(function(){
var W="https://admin.blazedoutdoorstv.workers.dev"; // your new Worker address, no slash at the end
var $=function(s){return document.querySelector(s)};
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
document.head.appendChild(el("style","","[hidden]{display:none!important}.pl,.pill{background:var(--card);border:1px solid var(--line);border-radius:18px}.pl{padding:14px;margin:0 0 24px;max-width:440px}.pl .t{overflow-wrap:anywhere}.pl .r{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--mute)}.pl input{flex:1;min-width:0;accent-color:var(--acc)}.pl button,.ad button{font:inherit;cursor:pointer;color:var(--ink);background:none;border:1px solid var(--line);border-radius:10px;padding:6px 14px}.pl .c{display:flex;justify-content:center;gap:12px;margin-top:8px}.pills{max-width:720px;margin:32px auto 0;padding:0 18px;display:flex;flex-wrap:wrap;gap:12px;align-items:center}.pill{display:flex;align-items:center;gap:10px;padding:10px 16px}.pill img{width:40px;height:40px;border-radius:50%}.pill small{display:block;color:var(--mute)}.st{width:12px;height:12px;border-radius:50%;background:#80848e}.gate{position:fixed;inset:0;z-index:50;background:var(--bg);color:var(--ink);border:0;font:700 32px 'Pixelify Sans',monospace;cursor:pointer}.ad{background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:18px;width:min(440px,92vw)}.ad input{width:100%;margin:4px 0 8px;font:inherit}.ad p{display:flex;gap:8px;align-items:center}.ad p span{flex:1}"));
var pills=el("div","pills",'<div class="pill">ð <b id="vw">â</b></div>'),foot=$("footer");foot.before(pills);
var admin=el("button","","Admin");admin.style.cssText="font:inherit;background:none;border:0;color:inherit;text-decoration:underline;cursor:pointer;margin-left:8px";foot.append(admin);

function setIcon(id){if(!id)return;var s=W+"/f/"+id;document.querySelectorAll("[data-i],link[rel=icon],link[rel=apple-touch-icon]").forEach(function(e){e[e.tagName==="LINK"?"href":"src"]=s})}

function player(list){
 var i=0,a=new Audio(),p=el("div","pl",'<div class="t"></div><div class="r"><span>0:00</span><input type="range" value="0" max="100" aria-label="Song progress"><span>0:00</span></div><div class="c"><button aria-label="Previous">â®</button><button aria-label="Play or pause">â¯</button><button aria-label="Next">â­</button></div>');
 $(".down").before(p);
 var s=p.querySelectorAll("span"),bar=p.querySelector("input"),b=p.querySelectorAll("button");
 function f(x){x=x||0;return Math.floor(x/60)+":"+String(Math.floor(x%60)).padStart(2,"0")}
 function load(n,go){i=(n+list.length)%list.length;a.src=W+"/f/"+list[i].id;p.querySelector(".t").textContent=list[i].title+" - "+list[i].artist;if(go)a.play().catch(function(){})}
 a.ontimeupdate=function(){s[0].textContent=f(a.currentTime);bar.value=a.currentTime/a.duration*100||0};
 a.onloadedmetadata=function(){s[1].textContent=f(a.duration)};a.onended=function(){load(i+1,true)};
 bar.oninput=function(){if(a.duration)a.currentTime=bar.value/100*a.duration};
 b[0].onclick=function(){load(i-1,true)};b[1].onclick=function(){a.paused?a.play():a.pause()};b[2].onclick=function(){load(i+1,true)};
 var v=el("div","r",'<button aria-label="Mute">ð</button><input type="range" max="100" aria-label="Volume">');p.append(v);
 var m=v.firstChild,vr=v.lastChild,saved=null;try{saved=localStorage.getItem("vol")}catch(e){}
 vr.value=saved===null?60:saved;a.volume=vr.value/100;
 vr.oninput=function(){a.volume=vr.value/100;try{localStorage.setItem("vol",vr.value)}catch(e){}};
 m.onclick=function(){a.muted=!a.muted;m.textContent=a.muted?"ð":"ð"};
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
function list(s){return String(s||"").replace("â","snow").replace("ð","leaves").replace("â¤ï¸","hearts").split(",").filter(function(k){return ART[k]})}
function effect(s){
 document.querySelectorAll(".fx").forEach(function(e){e.remove()});
 if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 list(s).forEach(function(k){for(var n=0;n<18;n++){var i=el("img","fx");i.src=ART[k];i.alt="";var z=10+Math.floor(Math.random()*3)*5;
  i.style.cssText="width:"+z+"px;left:"+Math.random()*96+"vw;animation-duration:"+(7+Math.random()*8)+"s;animation-delay:-"+Math.random()*15+"s";document.body.append(i)}});
}
document.head.appendChild(el("style","","@keyframes fall{to{transform:translateY(110vh) rotate(360deg)}}.fx{position:fixed;top:-30px;z-index:25;pointer-events:none;image-rendering:pixelated;animation:fall linear infinite}"
+".ad{background:#17122b;color:#fff;border:4px solid #000;border-radius:6px;padding:0 16px 18px;box-shadow:0 0 0 4px #2de071,0 0 50px #2de07188;font-family:'Pixelify Sans',monospace}.ad::backdrop{background:#000c}"
+".ad h3{margin:0 -16px 14px;padding:18px;font-size:30px;text-align:center;color:#fff;text-shadow:3px 3px 0 #000;border-bottom:8px solid #7a5230;background:linear-gradient(#5fd35f,#2f9e44)}"
+".ad h4{margin:20px 0 8px;font-size:20px;color:#ffd83d;text-shadow:2px 2px 0 #000}.ad input,.ad select{background:#0b0818;color:#fff;border:3px solid #6c4fd0;border-radius:2px;padding:8px}"
+".ad button{color:#fff;background:#6c4fd0;border:3px solid #000;border-radius:2px;box-shadow:inset 2px 2px #fff5,inset -3px -3px #0006;margin:3px 0;font-weight:700}.ad button:active{transform:translateY(2px)}.ad button[aria-pressed=true]{background:#2f9e44;box-shadow:0 0 14px #2de071}"
+".tiles{display:flex;gap:8px}.tiles div{flex:1;text-align:center;padding:10px;background:#0b0818;border:3px solid #38e1ff;font-size:13px}.tiles b{display:block;font-size:28px;color:#38e1ff}"));
function server(ip){
 if(!ip)return;var p=el("div","pill",'<i class="st"></i><div><b>The Lodge SMP</b><small>Checkingâ¦</small></div><button style="font:inherit;cursor:pointer">Copy IP</button>');pills.append(p);
 var b=p.querySelector("button");b.onclick=function(){navigator.clipboard.writeText(ip).then(function(){b.textContent="Copied"})};
 get("https://api.mcsrvstat.us/3/"+encodeURIComponent(ip)).then(function(d){
  p.querySelector("small").textContent=d.online?d.players.online+" / "+d.players.max+" playing":"Offline";
  p.querySelector(".st").style.background=d.online?"#23a55a":"#80848e"}).catch(function(){p.querySelector("small").textContent="Status unavailable"});
}
// Twitch live badge
fetch("https://decapi.me/twitch/uptime/mexytv_").then(function(r){return r.text()}).then(function(t){
 if(!/^\d+ (second|minute|hour|day|week)/.test(t))return;
 var l=el("a","btn","ð´ Live now on Twitch");l.href="https://twitch.tv/mexytv_";l.target="_blank";l.rel="noopener";l.style.cssText="background:#9146ff;color:#fff;margin:0 0 20px;align-self:flex-start;box-shadow:0 0 20px #9146ff";$(".hero h1").before(l)}).catch(function(){});
// live download counts; the numbers in the page stay if a source fails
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
function fail(e){alert(e.message)}
admin.onclick=function(){
 dlg.innerHTML='<h3>Admin</h3><input type="password" placeholder="Your code"><button>Unlock</button> <button>Close</button>';
 var b=dlg.querySelectorAll("button");b[0].onclick=function(){code=$(".ad input").value;api("/admin").then(panel).catch(fail)};b[1].onclick=function(){dlg.close()};dlg.showModal()};
function panel(c){
 dlg.innerHTML='<h3>mexytv control room</h3>Holiday icon<input type="file" id="ic" accept="image/png,image/jpeg,image/webp,image/gif"><button id="rs">Use normal icon</button><h4>Music</h4><div id="ls"></div><input type="file" id="mp" accept=".mp3,audio/mpeg"><input id="ti" placeholder="Song title"><input id="ar" placeholder="Artist"><button id="add">Add song</button><h4>Falling effects</h4><div id="fx"></div><h4>SMP server address (visitors can see it)</h4><input id="ip"><button id="si">Save server</button><h4>Discord user ID</h4><input id="di" inputmode="numeric"><button id="sd">Save ID</button> <button id="x">Close and refresh</button>';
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
  function draw(){t.textContent=x[1]+(lit()?": on":": off");t.setAttribute("aria-pressed",lit())}draw();
  t.onclick=function(){if(lit())on.splice(on.indexOf(x[0]),1);else on.push(x[0]);c.effect=on.join(",");draw();effect(c.effect);api("/admin","POST",JSON.stringify({effect:c.effect}),"application/json").catch(fail)};$("#fx").append(t," ")});
 var tl=el("div","tiles",'<div><b></b>views</div><div><b></b>songs</div>'),tb=tl.querySelectorAll("b");tb[0].textContent=$("#vw").textContent;tb[1].textContent=c.tracks.length;dlg.querySelector("h3").after(tl);
 $("#si").onclick=function(){save({server:$("#ip").value.trim()}).catch(fail)};
 $("#x").onclick=function(){location.reload()};
}
})();