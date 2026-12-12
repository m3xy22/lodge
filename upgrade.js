(function(){
var W="https://admin.blazedoutdoorstv.workers.dev"; // your new Worker address, no slash at the end
var $=function(s){return document.querySelector(s)};
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
document.head.appendChild(el("style","","[hidden]{display:none!important}.pl,.pill{background:var(--card);border:1px solid var(--line);border-radius:18px}.pl{padding:14px;margin:0 0 24px;max-width:440px}.pl .t{overflow-wrap:anywhere}.pl .r{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--mute)}.pl input{flex:1;min-width:0;accent-color:var(--acc)}.pl button,.ad button{font:inherit;cursor:pointer;color:var(--ink);background:none;border:1px solid var(--line);border-radius:10px;padding:6px 14px}.pl .c{display:flex;justify-content:center;gap:12px;margin-top:8px}.pills{max-width:720px;margin:32px auto 0;padding:0 18px;display:flex;flex-wrap:wrap;gap:12px;align-items:center}.pill{display:flex;align-items:center;gap:10px;padding:10px 16px}.pill img{width:40px;height:40px;border-radius:50%}.pill small{display:block;color:var(--mute)}.st{width:12px;height:12px;border-radius:50%;background:#80848e}.gate{position:fixed;inset:0;z-index:50;background:var(--bg);color:var(--ink);border:0;font:700 32px 'Pixelify Sans',monospace;cursor:pointer}.ad{background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:18px;width:min(440px,92vw)}.ad input{width:100%;margin:4px 0 8px;font:inherit}.ad p{display:flex;gap:8px;align-items:center}.ad p span{flex:1}"));
var pills=el("div","pills",'<div class="pill"><i class="fa-solid fa-chart-simple"></i> <b id="vw">\u2013</b></div>'),foot=$("footer");foot.before(pills);
var admin=el("button","","Admin");admin.style.cssText="font:inherit;background:none;border:0;color:inherit;text-decoration:underline;cursor:pointer;margin-left:8px";foot.append(admin);

function setIcon(id){if(!id)return;var s=W+"/f/"+id;document.querySelectorAll("[data-i],link[rel=icon],link[rel=apple-touch-icon]").forEach(function(e){e[e.tagName==="LINK"?"href":"src"]=s})}

function player(list){
 var i=0,a=new Audio(),p=el("div","pl",'<div class="t"></div><div class="r"><span>0:00</span><input type="range" value="0" max="100" aria-label="Song progress"><span>0:00</span></div><div class="c"><button aria-label="Previous"><i class="fa-solid fa-backward-step"></i></button><button aria-label="Play or pause"><i class="fa-solid fa-play"></i></button><button aria-label="Next"><i class="fa-solid fa-forward-step"></i></button></div>');
 $(".down").before(p);
 var s=p.querySelectorAll("span"),bar=p.querySelector("input"),b=p.querySelectorAll("button");
 function f(x){x=x||0;return Math.floor(x/60)+":"+String(Math.floor(x%60)).padStart(2,"0")}
 function load(n,go){i=(n+list.length)%list.length;a.src=W+"/f/"+list[i].id;p.querySelector(".t").textContent=list[i].title+" - "+list[i].artist;if(go)a.play().catch(function(){})}
 a.ontimeupdate=function(){s[0].textContent=f(a.currentTime);bar.value=a.currentTime/a.duration*100||0};
 a.onloadedmetadata=function(){s[1].textContent=f(a.duration)};a.onended=function(){load(i+1,true)};
 bar.oninput=function(){if(a.duration)a.currentTime=bar.value/100*a.duration};
 b[0].onclick=function(){load(i-1,true)};b[1].onclick=function(){a.paused?a.play():a.pause()};b[2].onclick=function(){load(i+1,true)};
 var v=el("div","r",'<button aria-label="Mute"><i class="fa-solid fa-volume-high"></i></button><input type="range" max="100" aria-label="Volume">');p.append(v);
 var m=v.firstChild,vr=v.lastChild,saved=null;try{saved=localStorage.getItem("vol")}catch(e){}
 vr.value=saved===null?60:saved;a.volume=vr.value/100;
 vr.oninput=function(){a.volume=vr.value/100;try{localStorage.setItem("vol",vr.value)}catch(e){}};
 m.onclick=function(){a.muted=!a.muted;m.innerHTML='<i class="fa-solid fa-'+(a.muted?"volume-xmark":"volume-high")+'"></i>'};
 function pp(x){b[1].innerHTML='<i class="fa-solid fa-'+x+'"></i>'}a.onplay=function(){pp("pause")};a.onpause=function(){pp("play")};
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
 $("#vw").textContent=c.views.toLocaleString();setIcon(c.icon);effect(c.effect);server(c.server);discord(c.discord);if(c.tracks.length)player(c.tracks)}).catch(function(){});

function get(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})}
function pix(rows,col){var r="";rows.forEach(function(l,y){l.split("").forEach(function(c,x){if(col[c])r+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+col[c]+'"/>'})});
 return "data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7 7" shape-rendering="crispEdges">'+r+'</svg>')}
var ART={snow:pix(["...a...",".a.a.a.","..aaa..","aaabaaa","..aaa..",".a.a.a.","...a..."],{a:"#8fd3ff",b:"#fff"}),
 leaves:pix(["....aa.","..aaba.",".aabaa.",".abaaa.",".baaa..",".baa...","c......"],{a:"#e07a1f",b:"#a8431a",c:"#6b3d1e"}),
 hearts:pix([".aa.aa.","abaaaaa","aaaaaaa",".aaaaa.","..aaa..","...a...","......."],{a:"#e8365d",b:"#ffc0cd"})};
function list(s){return String(s||"").replace("\u2744","snow").replace("\ud83c\udf42","leaves").replace("\u2764\ufe0f","hearts").split(",").filter(function(k){return ART[k]})}
function effect(s){
 document.querySelectorAll(".fx").forEach(function(e){e.remove()});
 if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 list(s).forEach(function(k){for(var n=0;n<18;n++){var i=el("img","fx");i.src=ART[k];i.alt="";var z=10+Math.floor(Math.random()*3)*5;
  i.style.cssText="width:"+z+"px;left:"+Math.random()*96+"vw;animation-duration:"+(7+Math.random()*8)+"s;animation-delay:-"+Math.random()*15+"s";document.body.append(i)}});
}
document.head.appendChild(el("style","","@keyframes fall{to{transform:translateY(110vh) rotate(360deg)}}.fx{position:fixed;top:-30px;z-index:25;pointer-events:none;image-rendering:pixelated;animation:fall linear infinite}"
+".ad{width:min(440px,94vw);max-height:92vh;padding:20px;border:1px solid #262626;border-radius:24px;background:#0a0a0a;color:#f5f5f5;font-family:Inter,system-ui,sans-serif}.ad::backdrop{background:#000d}.ad.full{width:min(1000px,96vw);height:92vh;padding:12px}"
+".ad h3{margin:0 0 12px;font-size:24px}.ad.full h3{padding:14px 18px;background:#171717;border-radius:16px;font-size:18px}.ad h4{margin:0 0 12px;font-size:15px}"
+".shell{display:grid;grid-template-columns:180px 1fr;gap:12px}.side{display:flex;flex-direction:column;gap:4px;background:#141414;border-radius:18px;padding:10px;align-self:start}.ad .side button{margin:0;border:0;text-align:left;background:none;color:#aaa;border-radius:999px;padding:11px 14px}.ad .side button[aria-current=true]{background:linear-gradient(90deg,#d98a5555,#d98a5508);color:#f0a06a}"
+".ad section,.card{background:#141414 radial-gradient(#ffffff0d 1px,transparent 1px) 0 0/14px 14px;border:1px solid #262626;border-radius:22px;padding:18px;margin:0 0 12px}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}.card{margin:0;color:#999;font-size:13px}.card>b{display:block;color:#fff;font-size:46px;line-height:1.2}"
+".bar{}.meter{height:14px;border-radius:9px;background:#2a2a2a;margin:4px 0 10px;overflow:hidden}.meter i{display:block;height:100%;background:#d98a55;border-radius:9px}.ring{width:130px;height:130px;border-radius:50%;margin:10px auto;display:grid;place-items:center}.ring b{width:104px;height:104px;border-radius:50%;background:#141414;display:grid;place-items:center;color:#fff;font-size:28px}"
+".ad input{width:100%;margin:0 0 8px;padding:12px;background:#0a0a0a;color:#fff;border:1px solid #333;border-radius:12px}.ad button{margin:4px 4px 0 0;padding:10px 18px;border:1px solid #333;border-radius:999px;background:#1c1c1c;color:#fff;font-weight:600}.ad #add,.ad #sd,.ad #si,.ad .go{background:#d98a55;border-color:#d98a55;color:#140b05}"
+".ad #fx button{display:flex;justify-content:space-between;align-items:center;width:100%;background:none;border:0;padding:10px 0;margin:0}#fx button::after{content:'';width:48px;height:28px;border-radius:20px;background:radial-gradient(circle at 14px 14px,#fff 10px,#333 11px)}#fx button[aria-pressed=true]::after{background:radial-gradient(circle at 34px 14px,#fff 10px,#d98a55 11px)}"
+"@media(max-width:640px){.shell{display:block}.side{flex-direction:row;overflow-x:auto;margin-bottom:12px}.ad .side button{white-space:nowrap}}"));
function server(ip){
 if(!ip)return;var p=el("div","pill",'<i class="st"></i><div><b>The Lodge SMP</b><small>Checking\u2026</small></div><button style="font:inherit;cursor:pointer">Copy IP</button>');pills.append(p);
 var b=p.querySelector("button");b.onclick=function(){navigator.clipboard.writeText(ip).then(function(){b.textContent="Copied"})};
 get("https://api.mcsrvstat.us/3/"+encodeURIComponent(ip)).then(function(d){
  p.querySelector("small").textContent=d.online?d.players.online+" / "+d.players.max+" playing":"Offline";
  p.querySelector(".st").style.background=d.online?"#23a55a":"#80848e"}).catch(function(){p.querySelector("small").textContent="Status unavailable"});
}
// Twitch live badge
fetch("https://decapi.me/twitch/uptime/mexytv_").then(function(r){return r.text()}).then(function(t){
 if(!/^\d+ (second|minute|hour|day|week)/.test(t))return;
 var l=el("a","btn",'<i class="fa-brands fa-twitch"></i> Live now on Twitch');l.href="https://twitch.tv/mexytv_";l.target="_blank";l.rel="noopener";l.style.cssText="background:#9146ff;color:#fff;margin:0 0 20px;align-self:flex-start;box-shadow:0 0 20px #9146ff";$(".hero h1").before(l)}).catch(function(){});
// live download counts; the numbers in the page stay if a source fails
document.querySelectorAll("#stats .nums > div").forEach(function(d){if(/followers/i.test(d.textContent))d.remove()});
var nums=document.querySelectorAll("#stats .nums b[data-n]"),tot=$("#stats .tot");
function show(e,n){e.dataset.n=n;setTimeout(function(){e.textContent=n.toLocaleString()},1000);
 show.t=setTimeout(function(){tot.textContent=(+nums[0].dataset.n + +nums[1].dataset.n).toLocaleString()},1100)}
get("https://api.cfwidget.com/minecraft/modpacks/the-lodge-play-your-way").then(function(d){if(d.downloads)show(nums[0],d.downloads.total)}).catch(function(){});
get("https://api.modrinth.com/v2/project/the-lodge").then(function(d){show(nums[1],d.downloads)}).catch(function(){});
var sn=$("#stats > p:last-child");if(sn)sn.textContent="Download counts update automatically.";

var code="",dlg=el("dialog","ad");document.body.append(dlg);
function api(path,method,body,type){var h={Authorization:code};if(type)h["Content-Type"]=type;
 return fetch(W+path,{method:method||"GET",headers:h,body:body}).then(function(r){return r.json().then(function(j){if(!r.ok)throw Error(j.error||"Failed");return j})})}
function save(x){return api("/admin","POST",JSON.stringify(x),"application/json").then(panel)}
var tab=0;
function layout(c){
 dlg.classList.add("full");
 var secs=[].slice.call(dlg.querySelectorAll("section")),close=$("#x"),shell=el("div","shell"),side=el("nav","side"),main=el("div");
 var d=[].map.call(document.querySelectorAll("#stats .nums b[data-n]"),function(e){return +e.dataset.n}),cf=d[0]||0,mr=d[1]||0,all=cf+mr,pc=all?Math.round(mr/all*100):0;
 function meter(n,v){return n+" \u00b7 "+v+'<div class="meter"><i style="width:'+(all?v/all*100:0)+'%"></i></div>'}
 var over=el("div","cards",'<div class="card">Total downloads<b>'+all+'</b>'+meter("CurseForge",cf)+meter("Modrinth",mr)+'</div><div class="card">Modrinth share<div class="ring" style="background:conic-gradient(#d98a55 '+pc+'%,#2a2a2a 0)"><b>'+pc+'%</b></div></div><div class="card">Page views<b></b>All time</div><div class="card">Songs<b>'+c.tracks.length+'</b>In your playlist</div>');
 over.children[2].querySelector("b").textContent=$("#vw").textContent;
 main.append(over,secs[1],secs[0],secs[2],secs[3],secs[4]);
 var groups=[["Overview",[over]],["Music",[secs[1]]],["Looks",[secs[0],secs[2]]],["Connections",[secs[3],secs[4]]]];
 function pick(n){tab=n;groups.forEach(function(g,k){g[1].forEach(function(e){e.hidden=k!==n});side.children[k].setAttribute("aria-current",k===n)})}
 groups.forEach(function(g,k){var t=el("button");t.textContent=g[0];t.onclick=function(){pick(k)};side.append(t)});
 close.style.width="auto";side.append(close);close.textContent="Close and refresh";shell.append(side,main);dlg.append(shell);pick(tab);
}
function fail(e){alert(e.message)}
admin.onclick=function(){
 dlg.classList.remove("full");
 dlg.innerHTML='<h3>Admin</h3><input type="password" placeholder="Your code"><button>Unlock</button> <button>Close</button>';
 var b=dlg.querySelectorAll("button");b[0].onclick=function(){code=$(".ad input").value;api("/admin").then(panel).catch(fail)};b[1].onclick=function(){dlg.close()};dlg.showModal()};
function panel(c){
 dlg.innerHTML='<h3>mexytv dashboard</h3><section><h4>Holiday icon</h4><input type="file" id="ic" accept="image/png,image/jpeg,image/webp,image/gif"><button id="rs">Use normal icon</button></section><section><h4>Music</h4><div id="ls"></div><input type="file" id="mp" accept=".mp3,audio/mpeg"><input id="ti" placeholder="Song title"><input id="ar" placeholder="Artist"><button id="add">Add song</button></section><section><h4>Falling effects</h4><div id="fx"></div></section><section><h4>SMP server address (visitors can see it)</h4><input id="ip"><button id="si">Save server</button></section><section><h4>Discord user ID</h4><input id="di" inputmode="numeric"><button id="sd">Save ID</button></section><button id="x" class="go" style="width:100%;margin-top:14px">Close and refresh</button>';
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
$("#ip").value=c.server||"";
 var on=list(c.effect);[["snow","Snow"],["leaves","Leaves"],["hearts","Hearts"]].forEach(function(x){var t=el("button");function lit(){return on.indexOf(x[0])>-1}
  function draw(){t.textContent=x[1];t.setAttribute("aria-pressed",lit())}draw();
  t.onclick=function(){if(lit())on.splice(on.indexOf(x[0]),1);else on.push(x[0]);c.effect=on.join(",");draw();effect(c.effect);api("/admin","POST",JSON.stringify({effect:c.effect}),"application/json").catch(fail)};$("#fx").append(t," ")});
 layout(c);
 $("#si").onclick=function(){save({server:$("#ip").value.trim()}).catch(fail)};
 $("#x").onclick=function(){location.reload()};
}
})();
