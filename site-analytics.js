// Optional page measurement. No third-party request before opt-in.
;(() => {
  if (location.hostname !== 'alihasnainvaservices.site' || document.getElementById('va-metrics')) return;
  const id='G-0MCKJ8H0SX', key='va-analytics-v1', off='ga-disable-'+id;
  let saved='', loaded=false;
  try {
    const p=JSON.parse(localStorage.getItem(key));
    if (p && p.until>Date.now()) saved=p.value;
  } catch {}
  const panel=document.createElement('aside');
  panel.id='va-metrics';
  panel.setAttribute('aria-label','Optional analytics');
  panel.style.cssText='position:fixed;z-index:10000;bottom:12px;left:12px;width:min(390px,calc(100% - 24px));box-sizing:border-box;background:white;color:#102b47;padding:16px;border:1px solid #a9c8c4;border-radius:14px;box-shadow:0 5px 28px #102b4722;font:15px/1.45 Arial,sans-serif;max-height:80vh;overflow:auto';
  panel.innerHTML='<strong>Optional analytics</strong><div style="margin:6px 0 12px">May I use Google Analytics cookies to see which pages visitors read? <a style="color:#006854;text-decoration:underline" href="/privacy.html">Privacy policy</a></div>';
  const settings=document.createElement('button');
  settings.type='button';
  settings.textContent='Analytics settings';
  settings.style.cssText='background:transparent;color:inherit;font:inherit;border:0;text-decoration:underline;cursor:pointer;padding:8px';
  (document.querySelector('footer')||document.body).append(settings);
  function start(){
    if(loaded){
      window[off]=false;
      window.gtag('consent','update',{analytics_storage:'granted'});
      return;
    }
    loaded=true;
    window[off]=false;
    window.dataLayer=window.dataLayer||[];
    function gtag(){window.dataLayer.push(arguments)}
    window.gtag=gtag;
    gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('set',{page_location:location.origin+location.pathname,page_referrer:document.referrer.split(/[?#]/)[0],allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000});
    window.dataLayer.push({'gtm.start': Date.now(),event:'gtm.js'});
    const tag=document.createElement('script');
    tag.async=true;tag.referrerPolicy='origin';
    tag.src='https://www.googletagmanager.com/gtm.js?id=GTM-NB3RSVLP';
    document.head.append(tag);
  }
  for(const value of ['Decline','Allow']){
    const button=document.createElement('button');
    button.type='button';button.textContent=value;
    button.style.cssText='font:600 15px Arial,sans-serif;background:#006854;color:#fff;padding:12px 18px;border-radius:7px;margin-right:8px;cursor:pointer;border:0';
    button.onclick=()=>{
      try{localStorage.setItem(key,JSON.stringify({value,until:Date.now()+15552000000}))}catch{}
      panel.hidden=true;
      if(value==='Allow') start();
      else {
        window[off]=true;
        if(loaded) window.gtag('consent','update',{analytics_storage:'denied'});
        for(const name of ['_ga','_ga_'+id.slice(2)]){
          for(const suffix of ['', '; Domain='+location.hostname]) document.cookie=name+'=; Max-Age=0; Path=/'+suffix;
        }
      }
    };
    panel.append(button);
  }
  settings.onclick=()=>{panel.hidden=false;panel.querySelector('button').focus()};
  panel.hidden=['Allow','Decline'].includes(saved);
  document.body.append(panel);
  if(saved==='Allow') start();
})();
