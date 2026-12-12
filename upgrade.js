(function(){
var W="https://admin.blazedoutdoorstv.workers.dev"; // your new Worker address, no slash at the end
var $=function(s){return document.querySelector(s)};
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
document.head.appendChild(el("style","","[hidden]{display:none!important}.pl,.pill{background:var(--card);border:1px solid var(--line);border-radius:18px}.pl{padding:14px;margin:0 0 24px;max-width:440px}.pl .t{overflow-wrap:anywhere}.pl .r{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--mute)}.pl input{flex:1;min-width:0;accent-color:var(--acc)}.pl button,.ad button{font:inherit;cursor:pointer;color:var(--ink);background:none;border:1px solid var(--line);border-radius:10px;padding:6px 14px}.pl .c{display:flex;justify-content:center;gap:12px;margin-top:8px}.pills{max-width:720px;margin:32px auto 0;padding:0 18px;display:flex;flex-wrap:wrap;gap:12px;align-items:center}.pill{display:flex;align-items:center;gap:10px;padding:10px 16px}.pill img{width:40px;height:40px;border-radius:50%}.pill small{display:block;color:var(--mute)}.st{width:12px;height:12px;border-radius:50%;background:#80848e}.gate{position:fixed;inset:0;z-index:50;background:var(--bg);color:var(--ink);border:0;font:700 32px 'Pixelify Sans',monospace;cursor:pointer}.ad{background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:18px;width:min(440px,92vw)}.ad input{width:100%;margin:4px 0 8px;font:inherit}.ad p{display:flex;gap:8px;align-items:center}.ad p span{flex:1}"));
var pills=el("div","pills",'<div class="pill">👁 <b id="vw">–</b></div>'),foot=$("footer");foot.before(pills);
var admin=el("button","","Admin");admin.style.cssText="font:inherit;background:none;border:0;color:inherit;text-decoration:underline;cursor:pointer;margin-left:8px";foot.append(admin);

function setIcon(id){if(!id)return;var s=W+"/f/"+id;document.querySelectorAll("[data-i],link[rel=icon],link[rel=apple-touch-icon]").forEach(function(e){e[e.tagName==="LINK"?"href":"src"]=s})}

function player(list){
 var i=0,a=new Audio(),p=el("div","pl",'<div class="t"></div><div class="r"><span>0:00</span><input type="range" value="0" max="100" aria-label="Song progress"><span>0:00</span></div><div class="c"><button aria-label="Previous">⏮</button><button aria-label="Play or pause">⏯</button><button aria-label="Next">⏭</button></div>');
 $(".down").before(p);
 var s=p.querySelectorAll("span"),bar=p.querySelector("input"),b=p.querySelectorAll("button");
 function f(x){x=x||0;return Math.floor(x/60)+":"+String(Math.floor(x%60)).padStart(2,"0")}
 function load(n,go){i=(n+list.length)%list.length;a.src=W+"/f/"+list[i].id;p.querySelector(".t").textContent=list[i].title+" - "+list[i].artist;if(go)a.play().catch(function(){})}
 a.ontimeupdate=function(){s[0].textContent=f(a.currentTime);bar.value=a.currentTime/a.duration*100||0};
 a.onloadedmetadata=function(){s[1].textContent=f(a.duration)};a.onended=function(){load(i+1,true)};
 bar.oninput=function(){if(a.duration)a.currentTime=bar.value/100*a.duration};
 b[0].onclick=function(){load(i-1,true)};b[1].onclick=function(){a.paused?a.play():a.pause()};b[2].onclick=function(){load(i+1,true)};
 load(0);var g=el("button","gate","Click to enter");g.onclick=function(){g.remove();a.play().catch(function(){})};document.body.append(g);
}

function discord(id){
 if(!/^\d{15,21}$/.test(id))return;
 var p=el("div","pill",'<img alt=""><div><b></b><small></small></div><i class="st"></i>');pills.prepend(p);p.hidden=true;
 function go(){fetch("https://api.lanyard.rest/v1/users/"+id).then(function(r){return r.json()}).then(function(j){
  if(!j.success)return;var d=j.data,u=d.discord_user,k=d.discord_status;p.hidden=false;
  if(u.avatar)p.querySelector("img").src="https://cdn.discordapp.com/avatars/"+id+"/"+u.avatar+".png?size=80";
  p.querySelector("b").textContent=u.username;p.querySelector("small").textContent={online:"Online",idle:"Idle",dnd:"Do not disturb",offline:"Offline"}[k];
  p.querySelector(".st").style.background={online:"#23a55a",idle:"#f0b232",dnd:"#f23f43",offline:"#80848e"}[k]}).catch(function(){})}
 go();setInterval(go,30000);
}

fetch(W+"/open",{method:"POST"}).then(function(r){return r.json()}).then(function(c){
 $("#vw").textContent=c.views.toLocaleString();setIcon(c.icon);discord(c.discord);if(c.tracks.length)player(c.tracks)}).catch(function(){});

var code="",dlg=el("dialog","ad");document.body.append(dlg);
function api(path,method,body,type){var h={Authorization:code};if(type)h["Content-Type"]=type;
 return fetch(W+path,{method:method||"GET",headers:h,body:body}).then(function(r){return r.json().then(function(j){if(!r.ok)throw Error(j.error||"Failed");return j})})}
function save(x){return api("/admin","POST",JSON.stringify(x),"application/json").then(panel)}
function fail(e){alert(e.message)}
admin.onclick=function(){
 dlg.innerHTML='<h3>Admin</h3><input type="password" placeholder="Your code"><button>Unlock</button> <button>Close</button>';
 var b=dlg.querySelectorAll("button");b[0].onclick=function(){code=$(".ad input").value;api("/admin").then(panel).catch(fail)};b[1].onclick=function(){dlg.close()};dlg.showModal()};
function panel(c){
 dlg.innerHTML='<h3>Dashboard</h3>Holiday icon<input type="file" id="ic" accept="image/png,image/jpeg,image/webp,image/gif"><button id="rs">Use normal icon</button><h4>Music</h4><div id="ls"></div><input type="file" id="mp" accept=".mp3,audio/mpeg"><input id="ti" placeholder="Song title"><input id="ar" placeholder="Artist"><button id="add">Add song</button><h4>Discord user ID</h4><input id="di" inputmode="numeric"><button id="sd">Save ID</button> <button id="x">Close and refresh</button>';
 $("#di").value=c.discord;
 c.tracks.forEach(function(t,n){var row=el("p","",'<span></span><button>Play first</button><button>Delete</button>'),b=row.querySelectorAll("button"),rest=c.tracks.filter(function(_,k){return k!==n});
  row.firstChild.textContent=t.title+" - "+t.artist;
  b[0].onclick=function(){save({tracks:[t].concat(rest)}).catch(fail)};
  b[1].onclick=function(){save({tracks:rest}).then(function(){return api("/file?id="+t.id,"DELETE")}).catch(fail)};$("#ls").append(row)});
 $("#ic").onchange=function(){var f=this.files[0];api("/file","PUT",f,f.type).then(function(r){return save({icon:r.id})}).catch(fail)};
 $("#rs").onclick=function(){save({icon:""}).catch(fail)};
 $("#add").onclick=function(){var f=$("#mp").files[0],ti=$("#ti").value,ar=$("#ar").value,btn=this;if(!f||!ti||!ar)return alert("Pick an MP3 and fill in both names");btn.disabled=true;
  api("/file","PUT",f,"audio/mpeg").then(function(r){return save({tracks:c.tracks.concat({id:r.id,title:ti,artist:ar})})}).catch(function(e){btn.disabled=false;fail(e)})};
 $("#sd").onclick=function(){save({discord:$("#di").value.trim()}).catch(fail)};
 $("#x").onclick=function(){location.reload()};
}
})();
