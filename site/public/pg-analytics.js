(function(){
  "use strict";
  if(window.pgAnalytics)return;
  var cookie="pg_analytics",sessionKey="pg-analytics-last-visit",lastLesson="",lastEvent="",lastEventAt=0;
  function choice(){var m=document.cookie.match(/(?:^|;\s*)pg_analytics=(accepted|declined)(?:;|$)/);return m?m[1]:""}
  function send(kind,level,item){
    if(choice()!=="accepted")return;
    var code=kind+":"+level+":"+item,now=Date.now();
    if(code===lastEvent&&now-lastEventAt<1200)return;
    lastEvent=code;lastEventAt=now;
    fetch("/api/usage",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:kind,level:level,item:item}),credentials:"same-origin",keepalive:true,referrerPolicy:"no-referrer"}).catch(function(){});
  }
  function visit(){
    if(choice()!=="accepted")return;
    try{
      var now=Date.now(),last=Number(sessionStorage.getItem(sessionKey)||0);
      if(!last||now-last>1800000)send("visit","none","site");
      sessionStorage.setItem(sessionKey,String(now));
    }catch(e){send("visit","none","site")}
  }
  function record(kind,level,item){visit();send(kind,level,item)}
  window.pgAnalytics={record:record};
  var style=document.createElement("style");
  style.textContent="#pg-cookie-notice{position:fixed;z-index:2147483000;bottom:16px;left:16px;width:min(460px,calc(100% - 32px));box-sizing:border-box;padding:19px;background:#f3e8d6;color:#10182a;border:2px solid #10182a;border-radius:16px;box-shadow:0 8px 28px #0004;font:16px/1.45 Arial,sans-serif;text-align:left;text-transform:none}#pg-cookie-notice h2{font-size:20px;font-weight:800;margin:0 0 6px}#pg-cookie-notice p{margin:0 0 12px}#pg-cookie-notice .pg-cookie-actions{display:flex;gap:8px;flex-wrap:wrap}#pg-cookie-notice button,#pg-cookie-settings{border:1px solid #10182a;border-radius:9px;padding:10px 12px;background:#dce5eb;color:#10182a;font:800 14px/1.3 Arial,sans-serif;min-height:44px;cursor:pointer}#pg-cookie-notice button{flex:1 1 150px}#pg-cookie-notice button:focus-visible,#pg-cookie-settings:focus-visible{outline:3px solid #312783;outline-offset:3px}#pg-cookie-settings{position:fixed;bottom:10px;left:10px;z-index:2147482999;background:#f3e8d6;font-size:12px;min-height:36px;padding:7px 10px}#pg-cookie-notice[hidden],#pg-cookie-settings[hidden]{display:none!important}";
  document.head.appendChild(style);
  var panel=document.createElement("section");panel.id="pg-cookie-notice";panel.setAttribute("role","region");panel.setAttribute("aria-label","Cookie and analytics preferences");panel.hidden=true;
  panel.innerHTML='<h2>COOKIE PREFERENCES</h2><p>Essential cookies keep the site working. With your permission, we also count visits, games played and study lessons opened to improve Portulgiza. We do not store names, answers or individual browsing histories in these statistics.</p><p>You can change your choice at any time. Learning works with or without analytics.</p><div class="pg-cookie-actions"><button type="button" data-choice="accepted">ALLOW ANALYTICS</button><button type="button" data-choice="declined">ESSENTIAL ONLY</button></div>';
  var settings=document.createElement("button");settings.id="pg-cookie-settings";settings.type="button";settings.textContent="COOKIE SETTINGS";
  document.body.appendChild(panel);document.body.appendChild(settings);
  function scanLesson(){
    var marker=document.querySelector("[data-pg-lesson][data-pg-level]"),key=marker?marker.dataset.pgLevel+":"+marker.dataset.pgLesson:"";
    if(choice()!=="accepted"){lastLesson="";return}
    if(key&&key!==lastLesson){record("study",marker.dataset.pgLevel,marker.dataset.pgLesson)}
    lastLesson=key;
  }
  function show(){panel.hidden=false;settings.hidden=true;panel.querySelector("button").focus()}
  function hide(){panel.hidden=true;settings.hidden=false}
  settings.addEventListener("click",show);
  panel.addEventListener("click",function(e){
    var value=e.target.dataset.choice;if(value!=="accepted"&&value!=="declined")return;
    document.cookie=cookie+"="+value+";Path=/;Max-Age=15552000;SameSite=Lax"+(location.protocol==="https:"?";Secure":"");
    if(value==="declined"){try{sessionStorage.removeItem(sessionKey)}catch(e){}lastLesson=""}
    hide();settings.focus();if(value==="accepted"){visit();scanLesson()}
  });
  if(!choice()){panel.hidden=false;settings.hidden=true}else{hide();visit();scanLesson()}
  // Detect actual lesson changes, not every dashboard or site interaction.
  if(!location.pathname.startsWith("/arcade/")){
    var observer=new MutationObserver(scanLesson);
    observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["data-pg-lesson","data-pg-level"]});
  }
  window.addEventListener("pageshow",function(){if(choice()==="accepted"){visit();scanLesson()}});
})();
