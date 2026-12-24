(function(){
"use strict";
// 營運系統（官網作品後台）的公開網址：作品從這裡讀，預約表單也送一份到這裡
// 十秩自己的營運系統（官網 /admin 轉過去，同一個網址，不用跨網站）
var OPS="/admin/api/public/website/shizhi";
var ART={"住宅新成屋": "<svg viewBox=\"0 0 300 300\" fill=\"none\" stroke=\"#1a1816\" stroke-width=\"1.2\" aria-hidden=\"true\"><path d=\"M20 240 H280\"/><path d=\"M40 240 V200 Q40 186 54 186 H200 Q214 186 214 200 V240 M40 212 H214 M52 186 V160 Q52 150 62 150 H192 Q202 150 202 160 V186\"/><path d=\"M240 240 V120 M225 120 H255 L248 92 H232 Z\"/><path d=\"M70 120 H190 V60 H70 Z M130 60 V120\" stroke=\"#b9ad9a\"/></svg>", "老屋翻新": "<svg viewBox=\"0 0 300 300\" fill=\"none\" stroke=\"#1a1816\" stroke-width=\"1.2\" aria-hidden=\"true\"><path d=\"M20 250 H280\"/><path d=\"M90 250 V120 A60 60 0 0 1 210 120 V250\"/><path d=\"M104 250 V124 A46 46 0 0 1 196 124 V250\" stroke=\"#b9ad9a\"/><path d=\"M130 250 V222 H170 V250 M126 222 H174\"/><path d=\"M40 250 V60 M260 250 V60 M40 60 H260\" stroke=\"#b9ad9a\"/></svg>", "商業空間": "<svg viewBox=\"0 0 300 300\" fill=\"none\" stroke=\"#1a1816\" stroke-width=\"1.2\" aria-hidden=\"true\"><path d=\"M20 250 H280\"/><path d=\"M50 250 V170 H250 V250 M50 186 H250\"/><path d=\"M90 30 V100 M150 30 V100 M210 30 V100\"/><path d=\"M76 100 Q90 82 104 100 Z M136 100 Q150 82 164 100 Z M196 100 Q210 82 224 100 Z\"/><path d=\"M80 170 V154 H100 V170 M190 170 V148 Q190 140 198 140 H206 Q214 140 214 148 V170\" stroke=\"#b9ad9a\"/></svg>", "局部改造": "<svg viewBox=\"0 0 300 300\" fill=\"none\" stroke=\"#1a1816\" stroke-width=\"1.2\" aria-hidden=\"true\"><path d=\"M20 250 H280\"/><path d=\"M40 40 H260\"/><path d=\"M60 40 C54 120 70 180 56 250 M80 40 C74 130 92 190 78 250 M100 40 C96 120 108 200 100 250\"/><path d=\"M240 40 C246 120 230 180 244 250 M220 40 C226 130 208 190 222 250 M200 40 C204 120 192 200 200 250\"/><path d=\"M120 60 H180 V200 H120 Z M150 60 V200 M120 130 H180\" stroke=\"#b9ad9a\"/></svg>"};
/* 照片縮小版：交給 Vercel 自動縮圖（依螢幕寬度給 320～1600 寬、自動轉成較小的 AVIF/WebP、放在離台灣近的主機）。
   本機預覽沒有這個服務就用原圖；縮圖失敗也會自動換回原圖 */
var IMGOPT=!/^(localhost|127\.)/.test(location.hostname);
function im(u,w){if(!IMGOPT||!u||!/^(https:\/\/pubputvcmxujatttxzdt\.supabase\.co\/storage\/v1\/object\/public\/website\/|\/images\/)/.test(u))return u;return "/_vercel/image?url="+encodeURIComponent(u)+"&w="+w+"&q=72";}
function srcset(u){var a=im(u,640);if(a===u)return "";return " srcset=\""+[640,1080,1600].map(function(w){return esc(im(u,w))+" "+w+"w";}).join(", ")+"\"";}
document.addEventListener("error",function(e){var t=e.target;if(t&&t.tagName==="IMG"&&t.dataset.orig&&t.src.indexOf("/_vercel/image")>=0){t.removeAttribute("srcset");t.src=t.dataset.orig;}},true);
function clean(s){s=String(s==null?"":s).trim(); return /^\[.*\]$/.test(s)?"":s;}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function pic(p){
  if(p.cover){return '<img src="'+esc(im(p.cover,640))+'"'+srcset(p.cover)+' sizes="(max-width:600px) 100vw, (max-width:960px) 50vw, 33vw" data-orig="'+esc(p.cover)+'" alt="'+esc([p.title,p.category?p.category+'室內設計':'室內設計','十秩設計'].filter(Boolean).join('｜'))+'" loading="lazy" decoding="async">';}
  return ART[p.category]||ART["住宅新成屋"];
}
function meta(p){
  return [p.category,clean(p.location),clean(p.size)?(clean(p.size)+" 坪"):""].filter(Boolean).map(esc).join("・");
}
var list=[];
function card(p,i){
  return '<article class="card" data-i="'+i+'"><div class="pic">'+pic(p)+'</div><div class="meta">'+
    '<h3><button type="button" class="open" data-i="'+i+'">'+esc(p.title)+'</button></h3><span class="loc">'+meta(p)+'</span></div></article>';
}
function renderHome(box,projects){
  list=projects;
  if(!list.length){box.innerHTML='<p class="empty">作品即將公開，敬請期待。</p>';return;}
  var fi=list.findIndex(function(p){return p.featured;}); if(fi<0)fi=0;
  var f=list[fi], rest=list.map(function(p,i){return i;}).filter(function(i){return i!==fi;}).slice(0,2);
  var h='<article class="feat" data-i="'+fi+'"><div class="pic">'+pic(f)+'</div><div class="ftxt">'+
    '<span class="cap">Featured Project</span><h3>'+esc(f.title)+'</h3>'+
    '<dl>'+(clean(f.location)?'<dt>地區</dt><dd>'+esc(f.location)+'</dd>':'')+(clean(f.size)?'<dt>坪數</dt><dd>'+esc(f.size)+' 坪</dd>':'')+(f.category?'<dt>類型</dt><dd>'+esc(f.category)+'</dd>':'')+(mats(f).length?'<dt>材質</dt><dd>'+mats(f).slice(0,6).map(esc).join('・')+'</dd>':'')+'</dl>'+
    (f.summary?'<p style="white-space:pre-line">'+esc(f.summary)+'</p>':'')+'<button type="button" class="more-btn" data-i="'+fi+'">查看作品 →</button></div></article>';
  if(rest.length){h+='<div class="duo">'+rest.map(function(i){return card(list[i],i);}).join('')+'</div>';}
  box.innerHTML=h;
  var all=document.getElementById("allBtn"), note=document.getElementById("moreNote");
  if(all&&list.length>3){all.hidden=false; if(note)note.textContent="以上為精選作品，更多過往案例請見全部作品。";}
}
var CATS=["住宅新成屋","老屋翻新","商業空間","局部改造"];
function renderArchive(box,projects){
  list=projects; var cat="全部";
  var tabs=document.getElementById("tabs");
  var used=CATS.filter(function(c){return list.some(function(p){return p.category===c;});});
  function draw(){
    var items=list.map(function(p,i){return [p,i];}).filter(function(x){return cat==="全部"||x[0].category===cat;});
    box.innerHTML=items.length?items.map(function(x){return card(x[0],x[1]);}).join(''):'<p class="empty">作品即將公開，敬請期待。</p>';
    tabs.innerHTML=(used.length>1?["全部"].concat(used):[]).map(function(c){return '<button type="button" class="tab'+(c===cat?' on':'')+'" data-cat="'+esc(c)+'" aria-pressed="'+(c===cat)+'">'+esc(c)+'</button>';}).join('');
  }
  tabs.addEventListener("click",function(e){var b=e.target.closest(".tab"); if(b){cat=b.getAttribute("data-cat"); draw();}});
  draw();
}
function render(projects){
  var ps=(projects||[]).filter(function(p){return p&&p.title&&p.published!==false;});
  var home=document.getElementById("projects"), arc=document.getElementById("archive");
  if(home)renderHome(home,ps); if(arc)renderArchive(arc,ps);
}
/* 材質清單（後台填的），作品頁顯示成一排標籤 */
function mats(p){return (Array.isArray(p&&p.materials)?p.materials:[]).map(function(m){return String(m||"").trim();}).filter(Boolean);}
function showMat(p){
  var desc=document.getElementById("pdDesc"); if(!desc)return;
  var box=document.getElementById("pdMat");
  if(!box){box=document.createElement("div");box.id="pdMat";box.className="pdmat";desc.parentNode.insertBefore(box,desc.nextSibling);}
  var m=mats(p); box.hidden=!m.length; box.textContent="";
  if(!m.length)return;
  var cap=document.createElement("span");cap.className="mcap";cap.textContent="Materials・材質";box.appendChild(cap);
  var ul=document.createElement("ul");m.forEach(function(x){var li=document.createElement("li");li.textContent=x;ul.appendChild(li);});box.appendChild(ul);
}
function openP(i){
  var p=list[i]; if(!p)return; var d=document.getElementById("pd");
  document.getElementById("pdTitle").textContent=p.title;
  document.getElementById("pdMeta").textContent=[p.category,clean(p.location),clean(p.size)?(clean(p.size)+" 坪"):""].filter(Boolean).join("・");
  document.getElementById("pdDesc").textContent=p.description||p.summary||"";
  showMat(p);
  var imgs=[]; if(p.cover)imgs.push(p.cover); (p.gallery||[]).forEach(function(g){var u=typeof g==="string"?g:(g&&g.image); if(u&&imgs.indexOf(u)<0)imgs.push(u);});
  gal(imgs,p.title);
  var was=d.open;
  if(d.showModal){if(!was)d.showModal();} else d.setAttribute("open","");
  // 打開時瀏覽器會把焦點放在關閉鈕上、出現外框，拿掉
  var x=document.getElementById("pdClose"); if(document.activeElement===x)x.blur();
  // 打開作品時記一筆瀏覽紀錄：手機按「上一頁」只會關掉作品，回到官網原本的位置
  if(!was&&!(history.state&&history.state.pd))history.pushState({pd:1},"");
}
/* 作品照片：一次看一張，左右切換（按鈕、鍵盤方向鍵、手機左右滑），下方一排小圖可以直接點 */
var G={imgs:[],i:0,title:""};
function gal(imgs,title){
  G.imgs=imgs; G.i=0; G.title=title||"";
  var box=document.getElementById("pdGal");
  if(!imgs.length){box.innerHTML="";return;}
  var many=imgs.length>1;
  box.innerHTML='<div class="pv">'+
    '<img class="pvimg" id="pvImg" alt="'+esc((title||'')+' 室內設計作品照片')+'" decoding="async">'+
    (many?'<button type="button" class="pvbtn prev" id="pvPrev" aria-label="上一張"><span aria-hidden="true">‹</span></button><button type="button" class="pvbtn next" id="pvNext" aria-label="下一張"><span aria-hidden="true">›</span></button>':'')+
    '<span class="pvcount" id="pvCount"></span></div>'+
    (many?'<div class="pvthumbs" id="pvThumbs">'+imgs.map(function(u,i){return '<button type="button" class="pvt" data-g="'+i+'" aria-label="第 '+(i+1)+' 張"><img src="'+esc(im(u,320))+'" data-orig="'+esc(u)+'" alt="" loading="lazy" decoding="async"></button>';}).join("")+'</div>':'');
  show(0);
}
function big(u){return im(u,(window.innerWidth||1000)*(window.devicePixelRatio||1)>1300?1600:1080);}
function show(i){
  var n=G.imgs.length; if(!n)return; G.i=(i+n)%n;
  var img=document.getElementById("pvImg"); img.dataset.orig=G.imgs[G.i]; img.src=big(G.imgs[G.i]); img.alt=G.title+"（第 "+(G.i+1)+" 張）";
  document.getElementById("pvCount").textContent=n>1?(G.i+1)+" / "+n:"";
  var th=document.getElementById("pvThumbs");
  if(th){[].forEach.call(th.children,function(b,k){var on=k===G.i;b.classList.toggle("on",on);b.setAttribute("aria-current",on?"true":"false");if(on&&b.scrollIntoView){var l=b.offsetLeft-(th.clientWidth-b.offsetWidth)/2;th.scrollTo?th.scrollTo({left:l,behavior:"smooth"}):(th.scrollLeft=l);}});}
  if(n>1){var pre=new Image();pre.src=big(G.imgs[(G.i+1)%n]);}
}
document.addEventListener("click",function(e){
  if(e.target.closest("#pvPrev"))show(G.i-1);
  else if(e.target.closest("#pvNext"))show(G.i+1);
  else{var t=e.target.closest(".pvt"); if(t)show(+t.getAttribute("data-g"));}
});
document.addEventListener("keydown",function(e){
  var d=document.getElementById("pd"); if(!d||!d.open||G.imgs.length<2)return;
  if(e.key==="ArrowLeft"){e.preventDefault();show(G.i-1);} else if(e.key==="ArrowRight"){e.preventDefault();show(G.i+1);}
});
(function(){var x0=null,y0=0;
  document.addEventListener("touchstart",function(e){var v=e.target.closest(".pv"); x0=v&&e.touches.length===1?e.touches[0].clientX:null; if(x0!==null)y0=e.touches[0].clientY;},{passive:true});
  document.addEventListener("touchend",function(e){if(x0===null)return; var t=e.changedTouches[0], dx=t.clientX-x0, dy=t.clientY-y0; x0=null; if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5)show(G.i+(dx<0?1:-1));},{passive:true});
})();
document.addEventListener("click",function(e){
  var t=e.target.closest("[data-i]"); if(t&&t.closest("#projects,#archive")){openP(+t.getAttribute("data-i"));}
});
var pd=document.getElementById("pd");
document.getElementById("pdClose").addEventListener("click",function(){pd.close();});
pd.addEventListener("click",function(e){if(e.target===pd)pd.close();});
// 按「上一頁」：關掉作品視窗
window.addEventListener("popstate",function(){if(pd.open)pd.close();});
// 用 X、點旁邊、按 Esc 關掉時，把剛剛那筆紀錄退掉，之後按「上一頁」才會正常回到前一頁
pd.addEventListener("close",function(){if(history.state&&history.state.pd)history.back();});

function applySite(d){
  document.querySelectorAll("[data-site]").forEach(function(el){var v=d[el.getAttribute("data-site")]; if(v==null||v==="")return; el.textContent=v; var k=el.getAttribute("data-kind"); if(k==="tel")el.href="tel:"+String(v).replace(/[^0-9+]/g,""); if(k==="mail")el.href="mailto:"+v; if(k==="map")el.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(v);});
  document.querySelectorAll("dd").forEach(function(dd){if(/^\[.*\]$/.test(dd.textContent.trim())){dd.hidden=true; if(dd.previousElementSibling)dd.previousElementSibling.hidden=true;}});
  document.querySelectorAll("[data-link]").forEach(function(el){var v=d[el.getAttribute("data-link")]; if(v){el.href=v;el.target="_blank";el.rel="noopener";} else {el.hidden=true;}});
  var fol=document.getElementById("follow"); if(fol&&!fol.querySelector("a:not([hidden])"))fol.hidden=true;
}
function get(u){return fetch(u,{cache:"no-cache"}).then(function(r){if(!r.ok)throw r;return r.json();});}
get("/content/site.json").then(applySite).catch(function(){});
// 作品：先讀營運系統（已發布的作品）；讀不到（逾時、錯誤）就退回讀原本的 /content/projects.json
function getOps(u){
  var ctl=window.AbortController?new AbortController():null, t=setTimeout(function(){if(ctl)ctl.abort();},6000);
  return fetch(u,ctl?{signal:ctl.signal}:{}).then(function(r){clearTimeout(t);if(!r.ok)throw r;return r.json();},function(e){clearTimeout(t);throw e;})
  .then(function(d){if(!d||!Array.isArray(d.projects))throw d;return d;});
}
getOps(OPS+"/projects").catch(function(){return get("/content/projects.json");})
.then(function(d){render(d.projects);}).catch(function(){render([]);});

// 預約表單：送到營運系統（建立客戶、提醒負責人、寄 Email 通知）
var form=document.getElementById("contactForm"), msg=document.getElementById("formMsg"), btn=document.getElementById("send");
if(form)form.addEventListener("submit",function(e){
  e.preventDefault(); btn.disabled=true; msg.textContent="傳送中…";
  var body=new URLSearchParams(new FormData(form)).toString();
  fetch(OPS+"/booking",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:body})
  .then(function(r){if(!r.ok)throw r; form.reset(); msg.textContent="已收到您的預約，我們會盡快與您聯繫。";})
  .catch(function(){msg.textContent="傳送失敗，請稍後再試，或直接來電／LINE 聯絡我們。";})
  .finally(function(){btn.disabled=false;});
});

})();
