(function(){
var W="https://admin.blazedoutdoorstv.workers.dev"; // your new Worker address, no slash at the end
var $=function(s){return document.querySelector(s)};
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
// Loading screen (once per visit)
(function(){var seen=null;try{seen=sessionStorage.getItem("ld")}catch(e){}
 if(seen||matchMedia("(prefers-reduced-motion:reduce)").matches)return;try{sessionStorage.setItem("ld","1")}catch(e){}
 document.head.appendChild(el("style","",".ld{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:var(--bg);color:var(--ink);transition:opacity .5s}.ld.off{opacity:0;pointer-events:none}.ld .ff{display:flex;gap:4px;align-items:flex-end;height:40px}.ld .ff i{width:10px;background:#f97316;transform-origin:bottom;animation:ldf .4s steps(2) infinite alternate}.ld .ff i:nth-child(1){height:18px}.ld .ff i:nth-child(2){height:34px;background:#ffc233;animation-delay:-.2s}.ld .ff i:nth-child(3){height:24px;animation-delay:-.1s}@keyframes ldf{to{transform:scaleY(.7)}}.ld .br{width:160px;height:10px;border-radius:99px;background:var(--line);overflow:hidden}.ld .br i{display:block;height:100%;width:0;background:var(--acc);animation:ldb 1.1s ease-out forwards}@keyframes ldb{to{width:100%}}"));
 var d=el("div","ld",'<div class="ff"><i></i><i></i><i></i></div><div class="px">Lighting the fire\u2026</div><div class="br"><i></i></div>');d.setAttribute("role","status");document.body.append(d);
 var done=function(){d.classList.add("off");setTimeout(function(){d.remove()},600)};setTimeout(done,1200);d.onclick=done})();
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
 $("#vw").textContent=c.views.toLocaleString();setIcon(c.icon);effect(c.effect);server(c.server);discord(c.discord);site(c);if(c.tracks.length)player(c.tracks)}).catch(function(){});

function get(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})}
function pix(rows,col){var r="";rows.forEach(function(l,y){l.split("").forEach(function(c,x){if(col[c])r+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+col[c]+'"/>'})});
 return "data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7 7" shape-rendering="crispEdges">'+r+'</svg>')}
var ART={snow:pix(["...a...",".a.a.a.","..aaa..","aaabaaa","..aaa..",".a.a.a.","...a..."],{a:"#8fd3ff",b:"#fff"}),
 leaves:pix(["....aa.","..aaba.",".aabaa.",".abaaa.",".baaa..",".baa...","c......"],{a:"#e07a1f",b:"#a8431a",c:"#6b3d1e"}),
 hearts:pix([".aa.aa.","abaaaaa","aaaaaaa",".aaaaa.","..aaa..","...a...","......."],{a:"#e8365d",b:"#ffc0cd"}),
 tree:pix(["...y...","..aaa..",".aabaa.","..aaa..",".abaaa.","aaaaaaa","...c..."],{a:"#2e9e4f",b:"#e8365d",y:"#ffd84a",c:"#6b3d1e"}),
 cane:pix(["..aba..",".a...b.",".b.....",".a.....",".b.....",".a.....",".b....."],{a:"#e8365d",b:"#ffffff"}),
 gift:pix(["..b.b..","...b...","aaabaaa","aaabaaa","bbbbbbb","aaabaaa","aaabaaa"],{a:"#d63a3a",b:"#ffd84a"}),
 bauble:pix(["...c...","..ccc..","..aaa..",".abaaa.",".aaaaa.",".aaaaa.","..aaa.."],{a:"#4aa3ff",b:"#fff",c:"#ffd84a"}),
 star:pix(["...a...","..aaa..","aaaaaaa",".aabaa.","..aaa..",".aa.aa.",".a...a."],{a:"#ffd84a",b:"#fff3b0"})};
var FX=[["snow","Snow"],["leaves","Leaves"],["hearts","Hearts"],["tree","Trees"],["cane","Candy canes"],["gift","Gifts"],["bauble","Ornaments"],["star","Stars"]];
function list(s){return String(s||"").replace("\u2744","snow").replace("\ud83c\udf42","leaves").replace("\u2764\ufe0f","hearts").split(",").filter(function(k){return ART[k]})}
function effect(s){
 document.querySelectorAll(".fx").forEach(function(e){e.remove()});
 if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 list(s).forEach(function(k){for(var n=0;n<14;n++){var i=el("img","fx");i.src=ART[k];i.alt="";var z=10+Math.floor(Math.random()*3)*5;
  i.style.cssText="width:"+z+"px;left:"+Math.random()*96+"vw;animation-duration:"+(7+Math.random()*8)+"s;animation-delay:-"+Math.random()*15+"s";document.body.append(i)}});
}
// leaderboard overrides (merge alt accounts, set stats, hide users) applied on top of the live data
var LB={},RAW={},VD={},DL={},ob=window.board;
function ov(id,l){var o=LB[id.slice(3)];if(!o||!l)return l;var m={},a=o.alias||{},s=o.set||{},h=o.hide||[];
 l.forEach(function(d){var n=a[d.name]||d.name;m[n]=(m[n]||0)+d.count});
 Object.keys(s).forEach(function(n){m[n]=s[n]});h.forEach(function(n){delete m[n]});
 return Object.keys(m).map(function(n){return{name:n,count:m[n]}}).sort(function(x,y){return y.count-x.count})}
if(ob)window.board=function(id,l,u){RAW[id]=[l,u];var o=ob(id,ov(id,l),u);tick();return o};
function rb(){Object.keys(RAW).forEach(function(id){window.board(id,RAW[id][0],RAW[id][1])})}
function users(id){var r=RAW[id];if(r&&r[0]&&r[0].length)return r[0];var k={"lb-chat":"chat","lb-bits":"bits","lb-gift":"gift"}[id];return(window.DATA&&window.DATA[k])||[]}
function banner(b){var o=$("#bn");if(o)o.remove();if(!b||!b.on||!b.text)return;var d=el("div","bn"),x=el("button","","\u00d7");d.id="bn";d.setAttribute("role","status");d.append(document.createTextNode(b.text),x);x.setAttribute("aria-label","Dismiss");x.onclick=function(){d.remove()};document.body.prepend(d)}
function social(s){if(!s)return;document.querySelectorAll("#links .links a").forEach(function(a){var v=s[a.textContent.trim().toLowerCase()];if(v&&/^https:\/\//i.test(v))a.href=v})}
var GOAL=0;
document.head.appendChild(el("style","","@keyframes cfall{to{transform:translateY(105vh) rotate(720deg)}}"));
function confetti(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 var cols=["#2de071","#ffd84a","#4a7dff","#e8365d","#fff"];
 for(var n=0;n<70;n++){var i=el("i");
  i.style.cssText="position:fixed;top:-12px;left:"+Math.random()*100+"vw;width:8px;height:8px;background:"+cols[n%5]+";z-index:60;pointer-events:none;animation:cfall "+(2+Math.random()*2.5)+"s linear "+Math.random()*.6+"s forwards";
  document.body.append(i);setTimeout(i.remove.bind(i),5500)}}
function goalBar(){var g=document.getElementById("goal");if(!g)return;var n=document.querySelectorAll("#stats .nums b[data-n]"),all=(+n[0].dataset.n||0)+(+n[1].dataset.n||0);
 if(!GOAL){g.hidden=true;return}var p=Math.min(100,Math.round(all/GOAL*100)),hit=all>=GOAL;g.hidden=false;
 g.querySelector("b").textContent=hit?"Goal reached!":all.toLocaleString()+" / "+GOAL.toLocaleString();g.querySelector(".gm i").style.width=p+"%";
 if(hit){var k="goal"+GOAL,seen=null;try{seen=localStorage.getItem(k)}catch(e){}
  if(!seen){try{localStorage.setItem(k,"1")}catch(e){}confetti()}}}
var TK=false;
function gal(l){var g=$("#gal");if(!g||!l||!l.length)return;
 l.forEach(function(x){var a=el("a"),i=el("img");a.href=W+"/f/"+x.id;a.target="_blank";a.rel="noopener";i.src=W+"/f/"+x.id;i.alt=x.alt||"Screenshot";i.loading="lazy";a.append(i);g.append(a)});
 $("#gallery").hidden=false;$("#ng").hidden=false}
function tick(){var o=$("#tkr");if(o)o.remove();if(!TK)return;var it=[];
 ov("lb-bits",users("lb-bits")).slice(0,5).forEach(function(d){it.push(d.name+" \u00b7 "+d.count.toLocaleString()+" bits")});
 ov("lb-gift",users("lb-gift")).slice(0,5).forEach(function(d){it.push(d.name+" \u00b7 "+d.count.toLocaleString()+" gifted subs")});
 if(!it.length)return;var b=el("div","tkr"),t=el("div","trk");b.id="tkr";b.setAttribute("aria-label","Top supporters");
 for(var n=0;n<2;n++)it.forEach(function(x){var e=el("span");e.textContent=x;t.append(e)});
 b.append(t);$("header").after(b)}
function shrink(f){return new Promise(function(ok){if(f.type==="image/gif"||f.size<1.5e6)return ok(f);var i=new Image(),u=URL.createObjectURL(f);
 i.onload=function(){var k=Math.min(1,1600/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext("2d").drawImage(i,0,0,c.width,c.height);c.toBlob(function(b){URL.revokeObjectURL(u);ok(b||f)},"image/jpeg",.85)};
 i.onerror=function(){ok(f)};i.src=u})}
function site(c){GOAL=+c.goal||0;goalBar();LB=c.lb||{};banner(c.banner);social(c.social);gal(c.gallery);TK=!!c.ticker;["lb-chat","lb-bits","lb-gift"].forEach(function(id){if(!RAW[id]){var l=users(id);if(l.length)RAW[id]=[l,{"lb-chat":"msgs","lb-bits":"bits","lb-gift":"subs"}[id]]}});rb();tick()}
document.head.appendChild(el("style","",`
@keyframes fall{to{transform:translateY(110vh) rotate(360deg)}}.fx{position:fixed;top:-30px;z-index:25;pointer-events:none;image-rendering:pixelated;animation:fall linear infinite}
@keyframes up{from{opacity:0;transform:translateY(12px)}}@keyframes glow{50%{box-shadow:0 0 30px #3b82f6aa}}@keyframes shine{to{background-position:200% 0}}
.bn{position:relative;z-index:35;padding:10px 44px;text-align:center;color:#fff;font:700 14px Inter,system-ui,sans-serif;background:linear-gradient(90deg,#3f6df0,#6f98ff,#3f6df0) 0 0/200% 100%;animation:shine 6s linear infinite;box-shadow:0 4px 24px #4a7dff66}
.bn button{position:absolute;right:10px;top:50%;translate:0 -50%;background:none;border:0;color:#fff;font-size:22px;cursor:pointer}
.adm{width:min(460px,94vw);max-height:94vh;padding:20px;border:1px solid #343a5e;border-radius:24px;color:#e6e9f5;font:600 14px/1.5 Inter,system-ui,sans-serif;scrollbar-width:thin;scrollbar-color:#3a4166 transparent;
background:radial-gradient(700px 360px at 90% -8%,#4a7dff30,transparent 65%),radial-gradient(500px 300px at -5% 105%,#7a5cff1f,transparent 65%),radial-gradient(#ffffff09 1px,transparent 1px) 0 0/16px 16px,linear-gradient(165deg,#1a1d36,#0f1124);
box-shadow:0 0 0 1px #ffffff0a inset,0 30px 80px #000c,0 0 70px #4a7dff26}
.adm::backdrop{background:#080a16d9;backdrop-filter:blur(6px)}.adm.full{width:min(1080px,96vw);height:92vh;padding:16px}
.gt,.hd h3{margin:0 0 14px;font:700 26px 'Pixelify Sans',monospace;letter-spacing:.5px;color:#fff}
.hd{position:relative;overflow:hidden;display:flex;align-items:center;gap:14px;padding:14px 16px;margin-bottom:14px;border-radius:18px;border:1px solid #3b4579;
background:radial-gradient(420px 150px at 0% 0%,#4a7dff4d,transparent 70%),radial-gradient(#ffffff0c 1px,transparent 1px) 0 0/14px 14px,linear-gradient(135deg,#283056,#1e2139);box-shadow:0 12px 30px #0006,0 1px 0 #ffffff1a inset}
.hd h3{margin:0;font-size:24px;line-height:1.1}.hd img{width:46px;height:46px;border-radius:12px;box-shadow:0 0 0 2px #4a7dff88,0 0 22px #4a7dff77;animation:fl 4s ease-in-out infinite}.hd small{display:block;color:#9aa3cc;font-weight:500}
.hd .x{margin:0 0 0 auto;display:inline-flex;align-items:center;gap:8px;white-space:nowrap}.hd .x .lg{display:none}
.shell{display:grid;grid-template-columns:210px minmax(0,1fr);gap:14px;align-items:start}.shell>*{min-width:0}
.side{position:sticky;top:0;display:flex;flex-direction:column;gap:3px;padding:8px;border-radius:18px;background:linear-gradient(180deg,#232844,#1c1f35);border:1px solid #30365a;box-shadow:0 10px 26px #0005}
.adm .side button{display:flex;align-items:center;gap:12px;margin:0;padding:11px 12px;border:0;border-radius:11px;background:none;color:#a4aac6;text-align:left;box-shadow:none;transition:background .15s,color .15s}
.side button i{width:18px;text-align:center}.adm .side button:hover{background:#2a2f4d;color:#fff;transform:none}
.adm .side button[aria-current=true]{background:linear-gradient(90deg,#4a7dff3d,#4a7dff0d);color:#fff;box-shadow:inset 3px 0 0 #4a7dff,0 0 20px #4a7dff22}.side button[aria-current=true] i{color:#7aa2ff;filter:drop-shadow(0 0 6px #4a7dff)}
.cd{position:relative;margin:0 0 14px;padding:18px;border-radius:18px;border:1px solid #30365a;background:radial-gradient(#ffffff08 1px,transparent 1px) 0 0/14px 14px,linear-gradient(180deg,#262a46,#1d2035);box-shadow:0 1px 0 #ffffff14 inset,0 12px 28px #0005;animation:up .4s both;transition:border-color .2s,box-shadow .2s,transform .2s}
.cd:hover{border-color:#4a7dff88;box-shadow:0 1px 0 #ffffff14 inset,0 12px 30px #0006,0 0 28px #4a7dff2e;transform:translateY(-1px)}
.cd h4{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:700 18px 'Pixelify Sans',monospace;color:#fff}.cd h4 i{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;background:#4a7dff26;color:#7aa2ff;font-size:14px;box-shadow:0 0 14px #4a7dff33}
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:14px}.cards .cd{margin:0;padding:16px}
.mu{color:#8f96b8;font-size:13px;font-weight:500}.big{display:block;font:700 40px/1.15 'Pixelify Sans',monospace;color:#fff;text-shadow:0 0 26px #4a7dff77}
.meter{height:12px;margin:4px 0 12px;border-radius:99px;background:#12142a;overflow:hidden;box-shadow:0 2px 4px #0008 inset}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#3f6df0,#7aa8ff);box-shadow:0 0 14px #4a7dffaa;transition:width .8s}
.ring{width:118px;height:118px;margin:10px auto 4px;border-radius:50%;display:grid;place-items:center;box-shadow:0 0 30px #4a7dff44}.ring b{width:92px;height:92px;border-radius:50%;background:#1e2136;display:grid;place-items:center;font:700 24px 'Pixelify Sans',monospace;box-shadow:0 2px 8px #000a inset}
.ch{width:100%;height:auto;display:block}.ch text{fill:#8f96b8;font:600 8px Inter,sans-serif}.ch .vn{fill:#dfe5ff}
.srv{display:flex;flex-direction:column;align-items:center;gap:12px;padding:26px 18px;text-align:center;background:radial-gradient(520px 200px at 50% -20%,#4a7dff3d,transparent 70%),radial-gradient(#ffffff0a 1px,transparent 1px) 0 0/14px 14px,linear-gradient(180deg,#2a2f4e,#1c1f33)}
.srv .si{width:60px;height:60px;border-radius:14px;box-shadow:0 0 0 2px #4a7dff77,0 0 26px #4a7dff66}.srv h5{margin:0;font:700 26px 'Pixelify Sans',monospace;color:#fff}.pp{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.pl2{display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:10px;background:#2c3050;color:#c9cee6;font-size:13px;border:1px solid #3a4166}.pl2.ok{background:#1b3a30;border-color:#2a6b4e;color:#6ee7a0}.pl2 .st{width:8px;height:8px;background:#23a55a;box-shadow:0 0 8px #23a55a}
.adm label{display:block;margin:2px 0 4px;color:#a4aac6;font-size:13px;font-weight:600}.adm .sw{display:flex;align-items:center;gap:10px;color:#e6e9f5;margin-bottom:10px;cursor:pointer}
.adm input:not([type=checkbox]):not([type=range]),.adm select{width:100%;margin:0 0 8px;padding:12px 14px;border:1px solid #30365a;border-radius:11px;background:#171a2e;color:#fff;font:inherit;outline:0;box-shadow:0 2px 5px #0006 inset;transition:border-color .2s,box-shadow .2s}
.adm select{appearance:none;padding-right:38px;background:#171a2e url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238b91ad' stroke-width='2.5' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat right 12px center/18px}
.adm input:focus,.adm select:focus{border-color:#4a7dff;box-shadow:0 0 0 3px #4a7dff33,0 0 18px #4a7dff44}.adm input[type=checkbox]{accent-color:#4a7dff;width:18px;height:18px}
.adm input[type=file]{padding:9px}.adm input[type=file]::file-selector-button{margin-right:12px;padding:6px 12px;border:0;border-radius:8px;background:#4a7dff;color:#fff;font:inherit;cursor:pointer}
.adm button{margin:4px 6px 0 0;padding:10px 18px;border:1px solid #3a4166;border-radius:11px;background:#2c3050;color:#dfe3f5;font:inherit;cursor:pointer;transition:transform .15s,background .15s,box-shadow .15s}
.adm button:hover{background:#383e62;transform:translateY(-1px)}.adm button:active{transform:translateY(1px)}.adm button:disabled{opacity:.5}
.adm .pri{border-color:#6f98ff66;background:linear-gradient(180deg,#5b8aff,#3f6df0);color:#fff;box-shadow:0 6px 18px #4a7dff55,0 1px 0 #ffffff40 inset}.adm .pri:hover{background:linear-gradient(180deg,#6d97ff,#4a78f7);box-shadow:0 8px 24px #4a7dff88,0 1px 0 #ffffff40 inset}
.adm .del{border-color:#ff8a8766;background:linear-gradient(180deg,#f57774,#e5504d);color:#fff;box-shadow:0 6px 18px #f0605d44}.adm .del:hover{background:linear-gradient(180deg,#ff8683,#ee5b58)}
.rw{display:flex;align-items:center;gap:8px;margin:0 0 8px;padding:8px 8px 8px 14px;border-radius:11px;background:#171a2e;border:1px solid #30365a}.rw span{flex:1;overflow-wrap:anywhere}.rw button{margin:0;padding:6px 12px}
.hr{border:0;border-top:1px solid #30365a;margin:14px 0}
#fx{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.adm .tl{position:relative;display:flex!important;flex-direction:row;align-items:center;gap:10px;margin:0!important;padding:12px 14px;border-radius:11px;background:#232842;border:1px solid #30365a;color:#c9cee6!important;cursor:pointer;transition:.2s}
.adm .tl:hover{border-color:#4a7dff77}.adm .tl input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}.adm .tl img{width:26px;height:26px;image-rendering:pixelated;transition:transform .2s}.adm .tl:hover img{transform:scale(1.2) rotate(-6deg)}.adm .tl span{flex:1}
.adm .tl::after{content:"\\2713";width:20px;height:20px;border-radius:6px;border:1.5px solid #3b4166;background:#1a1d32;display:grid;place-items:center;font-size:12px;color:transparent;flex:none}
.adm .tl.on{background:linear-gradient(135deg,#2e3f78,#26335f);border-color:#4a6bd0;color:#fff!important;box-shadow:0 0 20px #4a7dff33}.adm .tl.on::after{background:#4a7dff;border-color:#4a7dff;color:#fff;box-shadow:0 0 10px #4a7dff}
.bt{margin-left:auto;padding:3px 10px;border-radius:99px;background:#2b3a6b;color:#9db8ff;font:700 10px Inter,sans-serif;font-style:normal;letter-spacing:.5px}
.chips{display:flex;flex-wrap:wrap;gap:8px}.chips span{padding:8px 14px;border-radius:11px;background:#2c3050;border:1px solid #3a4166}.chips small{color:#8f96b8;margin-left:6px}
@media(min-width:900px){.cards{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:700px){.adm.full{padding:12px;border-radius:20px}.shell{display:block}.hd{padding:12px}.hd h3{font-size:20px}.hd img{width:40px;height:40px}.hd .x .lg{display:inline}.hd .x .sh{display:none}
.side{flex-direction:row;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;margin:0 0 12px;z-index:5;background:#1e2238f2;backdrop-filter:blur(12px);-webkit-mask:linear-gradient(90deg,#000 88%,transparent)}.side::-webkit-scrollbar{display:none}
.adm .side button{white-space:nowrap;scroll-snap-align:center;padding:10px 14px}.big{font-size:32px}.cards .cd{padding:14px}.ring{width:96px;height:96px}.ring b{width:74px;height:74px;font-size:20px}.cd{padding:16px}}
@media(prefers-reduced-motion:reduce){.bn,.cd,.hd img{animation:none}}
`));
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
function show(e,n){if(typeof n!=="number")return;e.dataset.n=n;setTimeout(function(){e.textContent=n.toLocaleString()},1000);
 show.t=setTimeout(function(){tot.textContent=(+nums[0].dataset.n + +nums[1].dataset.n).toLocaleString();goalBar()},1100)}
get("https://api.cfwidget.com/minecraft/modpacks/the-lodge-play-your-way").then(function(d){if(d.downloads)show(nums[0],d.downloads.total)}).catch(function(){});
get("https://api.modrinth.com/v2/project/the-lodge").then(function(d){show(nums[1],d.downloads)}).catch(function(){});
var sn=$("#stats > p:last-child");if(sn)sn.textContent="Download counts update automatically.";

var code="",dlg=el("dialog","adm"),tab=0;document.body.append(dlg);
function api(path,method,body,type){var h={Authorization:code};if(type)h["Content-Type"]=type;
 return fetch(W+path,{method:method||"GET",headers:h,body:body}).then(function(r){return r.json().then(function(j){if(!r.ok)throw Error(j.error||"Failed");return j})})}
function save(x){return api("/admin","POST",JSON.stringify(x),"application/json").then(panel)}
function fail(e){alert(e.message)}
function sec(i,t,h,x){return el("section","cd",'<h4><i class="fa-solid fa-'+i+'"></i>'+t+(x||"")+"</h4>"+(h||""))}
function bt(l,c,f){var b=el("button",c||"");b.textContent=l;b.onclick=f;return b}
function row(t,b){var r=el("div","rw"),s=el("span");s.textContent=t;r.append(s);b.forEach(function(x){r.append(x)});return r}
function fill(s,arr,unit){s.innerHTML="";if(!arr.length)s.append(new Option("No users yet",""));arr.forEach(function(d){s.append(new Option(d.name+" \u00b7 "+d.count.toLocaleString()+" "+unit,d.name))})}
admin.onclick=function(){
 dlg.className="adm";dlg.innerHTML='<h3 class="gt">Admin</h3><input type="password" placeholder="Your code" aria-label="Admin code"><button class="pri">Unlock</button><button>Close</button>';
 var b=dlg.querySelectorAll("button"),i=dlg.querySelector("input");
 b[0].onclick=function(){code=i.value;api("/admin").then(panel).catch(fail)};b[1].onclick=function(){dlg.close()};
 i.onkeydown=function(e){if(e.key==="Enter")b[0].click()};dlg.showModal()};

function lbCard(c,id,title,unit){
 var k=id.slice(3),o=(c.lb&&c.lb[k])||{},us=users(id),s=sec("trophy",title);
 s.insertAdjacentHTML("beforeend",'<label>Pick a user</label><select class="u" aria-label="User"></select><input class="nm" placeholder="Or type a name to add someone"><input class="ct" inputmode="numeric" placeholder="Stat total"><button class="pri s">Set stat</button><button class="del h">Hide user</button><hr class="hr"><label>Merge an alt account into the main account</label><select class="al" aria-label="Alt account"></select><select class="mn" aria-label="Main account"></select><button class="pri m">Merge alt into main</button><div class="ru" style="margin-top:14px"></div>');
 var u=s.querySelector(".u"),nm=s.querySelector(".nm"),ct=s.querySelector(".ct"),al=s.querySelector(".al"),mn=s.querySelector(".mn"),ru=s.querySelector(".ru");
 fill(u,us,unit);fill(al,us,unit);fill(mn,us,unit);
 function cur(){var d=us.filter(function(x){return x.name===u.value})[0];ct.value=d?d.count:""}u.onchange=cur;cur();
 function upd(f){var l=JSON.parse(JSON.stringify(c.lb||{})),r=l[k]=l[k]||{};r.alias=r.alias||{};r.set=r.set||{};r.hide=r.hide||[];f(r);save({lb:l}).catch(fail)}
 s.querySelector(".s").onclick=function(){var n=nm.value.trim()||u.value,v=parseInt(ct.value,10);if(!n||isNaN(v))return alert("Pick or type a name and enter a number");upd(function(r){r.set[n]=v;r.hide=r.hide.filter(function(x){return x!==n})})};
 s.querySelector(".h").onclick=function(){var n=nm.value.trim()||u.value;if(!n)return;upd(function(r){if(r.hide.indexOf(n)<0)r.hide.push(n)})};
 s.querySelector(".m").onclick=function(){if(!al.value||!mn.value||al.value===mn.value)return alert("Pick two different accounts");upd(function(r){r.alias[al.value]=mn.value})};
 Object.keys(o.alias||{}).forEach(function(a){ru.append(row(a+" \u2192 "+o.alias[a],[bt("Undo","",function(){upd(function(r){delete r.alias[a]})})]))});
 Object.keys(o.set||{}).forEach(function(n){ru.append(row(n+" = "+o.set[n].toLocaleString()+" "+unit,[bt("Undo","",function(){upd(function(r){delete r.set[n]})})]))});
 (o.hide||[]).forEach(function(n){ru.append(row(n+" is hidden",[bt("Show","",function(){upd(function(r){r.hide=r.hide.filter(function(x){return x!==n})})})]))});
 return s}

function panel(c){
 if(c.vd)VD=c.vd;DL=c.dl||{};LB=c.lb||{};rb();
 var d=[].map.call(document.querySelectorAll("#stats .nums b[data-n]"),function(e){return +e.dataset.n}),cf=d[0]||0,mr=d[1]||0,all=cf+mr,pc=all?Math.round(mr/all*100):0,g=+c.goal||0,gp=g?Math.min(100,Math.round(all/g*100)):0,today=new Date().toISOString().slice(0,10);
 function meter(n,v){return n+" \u00b7 "+v.toLocaleString()+'<div class="meter"><i style="width:'+(all?v/all*100:0)+'%"></i></div>'}
 function chart(){var s='<svg class="ch" viewBox="0 0 392 134" role="img" aria-label="Views per day, last 14 days"><defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7aa2ff"/><stop offset="1" stop-color="#4a7dff"/></linearGradient></defs>',mx=1,days=[],t=0,i,k;
  for(i=13;i>=0;i--){k=new Date(Date.now()-i*864e5).toISOString().slice(0,10);days.push([k,VD[k]||0]);mx=Math.max(mx,VD[k]||0);t+=VD[k]||0}
  days.forEach(function(x,n){var h=Math.round(x[1]/mx*80),cx=n*28+14;s+='<rect x="'+(cx-10)+'" y="'+(104-h)+'" width="20" height="'+Math.max(h,2)+'" rx="5" fill="url(#vg)"><title>'+x[0]+": "+x[1]+' views</title></rect><text class="vn" x="'+cx+'" y="'+(100-h)+'" text-anchor="middle">'+(x[1]||"")+'</text><text x="'+cx+'" y="122" text-anchor="middle">'+x[0].slice(8)+"</text>"});
  return s+'</svg><p class="mu">'+t.toLocaleString()+" views in the last 14 days. Counting started when the Worker was updated, so older days show nothing.</p>"}
function dlChart(){var ks=Object.keys(DL).sort().slice(-30);
 if(ks.length<2)return '<p class="mu">Collecting data. A snapshot is saved once a day, so the chart fills in over the next few days.'+(ks.length?" First snapshot: "+ks[0]+" \u00b7 "+(DL[ks[0]].cf+DL[ks[0]].mr).toLocaleString()+" downloads.":"")+"</p>";
 var v=ks.map(function(k){return DL[k].cf+DL[k].mr}),mn=Math.min.apply(null,v),mx=Math.max.apply(null,v),r=Math.max(mx-mn,1),n=v.length,
 pts=v.map(function(y,i){return[Math.round(14+i*(364/(n-1))),Math.round(96-(y-mn)/r*70)]}),
 s='<svg class="ch" viewBox="0 0 392 134" role="img" aria-label="Total downloads per day, last 30 days"><polyline points="'+pts.map(function(q){return q.join(",")}).join(" ")+'" fill="none" stroke="#7aa2ff" stroke-width="3" stroke-linejoin="round"/>';
 pts.forEach(function(q,i){s+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="4" fill="#4a7dff"><title>'+ks[i]+": "+v[i].toLocaleString()+" downloads</title></circle>"});
 s+='<text class="vn" x="'+pts[n-1][0]+'" y="'+(pts[n-1][1]-10)+'" text-anchor="end">'+v[n-1].toLocaleString()+'</text><text x="14" y="122">'+ks[0].slice(5)+'</text><text x="378" y="122" text-anchor="end">'+ks[n-1].slice(5)+"</text>";
 return s+'</svg><p class="mu">+'+(v[n-1]-v[0]).toLocaleString()+" downloads since "+ks[0]+".</p>"}
 dlg.className="adm full";
 dlg.innerHTML='<div class="hd"><img alt=""><div><h3>mexytv dashboard</h3><small>Admin panel \u00b7 The Lodge</small></div><button class="x pri" aria-label="Close and refresh"><i class="fa-solid fa-xmark"></i><span class="lg">Close</span><span class="sh">Close and refresh</span></button></div><div class="shell"><nav class="side"></nav><div class="main"></div></div>';
 dlg.querySelector(".hd img").src=$("#hi").src;
 var side=dlg.querySelector(".side"),main=dlg.querySelector(".main"),T=[[],[],[],[],[],[]];

 // Overview
 var cards=el("div","cards",'<div class="cd"><span class="mu"><i class="fa-solid fa-download"></i> Total downloads</span><b class="big">'+all.toLocaleString()+"</b>"+meter("CurseForge",cf)+meter("Modrinth",mr)+'</div><div class="cd"><span class="mu"><i class="fa-solid fa-chart-pie"></i> Modrinth share</span><div class="ring" style="background:conic-gradient(#4a7dff '+pc+'%,#15172a 0)"><b>'+pc+'%</b></div></div><div class="cd"><span class="mu"><i class="fa-solid fa-eye"></i> Page views</span><b class="big">'+$("#vw").textContent+'</b><span class="mu">All time \u00b7 '+(VD[today]||0)+' today</span></div><div class="cd"><span class="mu"><i class="fa-solid fa-music"></i> Songs</span><b class="big">'+c.tracks.length+'</b><span class="mu">In your playlist</span></div>');
 var sv=el("div","cd srv",'<img class="si" alt=""><h5>The Lodge SMP</h5><div class="pp"></div>'),pp=sv.querySelector(".pp");sv.querySelector(".si").src=$("#hi").src;
 function pill(i,x,k){var p=el("span","pl2 "+(k||""),i==="st"?'<i class="st"></i>':'<i class="fa-solid fa-'+i+'"></i>');p.append(document.createTextNode(x));pp.append(p)}
 clearInterval(panel.t);dlg.onclose=function(){clearInterval(panel.t)};
 function chk(){get("https://api.mcsrvstat.us/3/"+encodeURIComponent(c.server)).then(function(j){pp.innerHTML="";
  if(j.online){pill("st","Online","ok");pill("users",j.players.online+"/"+j.players.max+" players");if(j.version)pill("bookmark",j.version);
   (j.players.list||[]).forEach(function(p){pill("user",p.name)})}
  else pill("st","Offline or asleep")}).catch(function(){pp.innerHTML="";pill("triangle-exclamation","Status unavailable")})}
 if(c.server){pill("st","Checking\u2026");chk();panel.t=setInterval(chk,30000);
  sv.append(bt("Refresh","",chk),bt("Open Pixly","pri",function(){window.open("https://pixly.gg","_blank","noopener")}))}
 else pill("server","Add the server address in Links");
 var gl=sec("bullseye","Download goal",'<div class="meter"><i style="width:'+gp+'%"></i></div><p class="mu">'+all.toLocaleString()+" of "+(g?g.toLocaleString()+" \u00b7 "+gp+"%"+(all>=g?" \u00b7 Reached! Set a new goal":""):"no goal set")+'</p><input id="gl" inputmode="numeric" placeholder="Goal number, e.g. 100" aria-label="Goal number"><button class="pri" id="gs">Save goal</button>',' <em class="bt">ADMIN ONLY</em>');
 T[0]=[cards,sv,gl,sec("chart-line","Download history",dlChart()),sec("chart-column","Views per day",chart())];

 // Music
 var ms=sec("music","Music",'<div id="ls"></div><input type="file" id="mp" accept=".mp3,audio/mpeg"><input id="ti" placeholder="Song title"><input id="ar" placeholder="Artist"><button class="pri" id="add">Add song</button>');
 c.tracks.forEach(function(t,n){var rest=c.tracks.filter(function(_,k){return k!==n});
  ms.querySelector("#ls").append(row(t.title+" - "+t.artist,[bt("Play first","",function(){save({tracks:[t].concat(rest)}).catch(fail)}),bt("Delete","del",function(){save({tracks:rest}).then(function(){return api("/file?id="+t.id,"DELETE")}).catch(fail)})]))});
 T[1]=[ms];

 // Looks
 var ic=sec("image","Holiday icon",'<input type="file" id="ic" accept="image/png,image/jpeg,image/webp,image/gif"><button id="rs">Use normal icon</button>');
 var fx=sec("snowflake","Falling effects",'<div id="fx"></div>'),on=list(c.effect);
 FX.forEach(function(x){var t=el("label","tl"),i=el("input"),im=el("img"),sp=el("span");i.type="checkbox";i.checked=on.indexOf(x[0])>-1;im.src=ART[x[0]];im.alt="";sp.textContent=x[1];t.append(i,im,sp);t.classList.toggle("on",i.checked);
  i.onchange=function(){t.classList.toggle("on",i.checked);var n=on.indexOf(x[0]);if(i.checked&&n<0)on.push(x[0]);if(!i.checked&&n>-1)on.splice(n,1);c.effect=on.join(",");effect(c.effect);api("/admin","POST",JSON.stringify({effect:c.effect}),"application/json").catch(fail)};
  fx.querySelector("#fx").append(t)});
 var bn=sec("bullhorn","Announcement banner",'<label class="sw"><input type="checkbox" id="bo"> Show the banner on the site</label><input id="bx" maxlength="140" placeholder="New update out!" aria-label="Banner message"><button class="pri" id="bs">Save banner</button>');
 var gs2=sec("images","Screenshots",'<div id="gls"></div><input type="file" id="gp" accept="image/png,image/jpeg,image/webp,image/gif"><input id="ga" placeholder="Caption (optional)" aria-label="Screenshot caption"><button class="pri" id="gadd">Add screenshot</button><p class="mu">Big photos are shrunk automatically before upload.</p>'),gal0=c.gallery||[];
 gal0.forEach(function(x,n){gs2.querySelector("#gls").append(row(x.alt||"Screenshot "+(n+1),[bt("Delete","del",function(){save({gallery:gal0.filter(function(_,k){return k!==n})}).then(function(){return api("/file?id="+x.id,"DELETE")}).catch(fail)})]))});
 var tk=sec("arrows-left-right","Supporters ticker",'<label class="sw"><input type="checkbox" id="tko"> Show a scrolling strip of top bits and gifters</label><button class="pri" id="tks">Save ticker</button>');
 T[2]=[ic,fx,gs2,tk,bn];

 // Leaderboards
 T[3]=[lbCard(c,"lb-chat","Top chatters","msgs"),lbCard(c,"lb-bits","Bits leaders","bits"),lbCard(c,"lb-gift","Top gifters","subs")];

 // Links
 var so=sec("share-nodes","Social links",'<p class="mu">Full links starting with https://</p>'),S=c.social||{},ins=[];
 [["tiktok","TikTok","https://www.tiktok.com/@m3xytv"],["twitch","Twitch","https://twitch.tv/mexytv_"],["instagram","Instagram","https://www.instagram.com/m3xytv"]].forEach(function(x){var i=el("input");i.placeholder=x[1]+" link ("+x[2]+")";i.setAttribute("aria-label",x[1]+" link");i.value=S[x[0]]||"";i.dataset.k=x[0];ins.push(i);so.append(i)});
 so.append(bt("Save links","pri",function(){var o={};for(var n=0;n<ins.length;n++){var v=ins[n].value.trim();if(v&&!/^https:\/\//i.test(v))return alert("Links must start with https://");o[ins[n].dataset.k]=v}save({social:o}).catch(fail)}));
 var dc=sec("comments","Discord user ID",'<input id="di" inputmode="numeric" aria-label="Discord user ID"><button class="pri" id="sd">Save ID</button>');
 var sr=sec("server","SMP server address (visitors can see it)",'<input id="ip" aria-label="Server address"><button class="pri" id="si">Save server</button>');
 T[4]=[so,dc,sr];

 // Mods (admin only beta)
 var md=sec("cubes","Mod list",'<div id="ml"></div><input id="mn1" placeholder="Mod name" aria-label="Mod name"><input id="mn2" placeholder="Version or note (optional)" aria-label="Mod note"><button class="pri" id="ma">Add mod</button>',' <em class="bt">BETA \u00b7 ADMIN ONLY</em>'),mods=c.mods||[];
 mods.forEach(function(m,n){md.querySelector("#ml").append(row(m.name+(m.note?" \u00b7 "+m.note:""),[bt("Delete","del",function(){save({mods:mods.filter(function(_,k){return k!==n})}).catch(fail)})]))});
 var pv=sec("eye","Preview",'<p class="mu">Visitors can\u2019t see this page yet. The Worker never sends the mod list to the public site.</p><div class="chips"></div>');
 mods.forEach(function(m){var s=el("span");s.textContent=m.name;if(m.note){var q=el("small");q.textContent=m.note;s.append(q)}pv.querySelector(".chips").append(s)});
 if(!mods.length)pv.querySelector(".chips").textContent="No mods added yet.";
 T[5]=[md,pv];

 var groups=[["Overview","gauge-high"],["Music","music"],["Looks","wand-magic-sparkles"],["Leaderboards","trophy"],["Links","link"],["Mods","cubes"]],tabs=[];
 function pick(n){tab=n;tabs.forEach(function(t,k){t.hidden=k!==n;side.children[k].setAttribute("aria-current",k===n)});try{side.children[n].scrollIntoView({inline:"center",block:"nearest"})}catch(e){}}
 groups.forEach(function(g,k){var t=el("div","tab");T[k].forEach(function(e){t.append(e)});tabs.push(t);main.append(t);
  var b=el("button","",'<i class="fa-solid fa-'+g[1]+'"></i>'+g[0]);b.onclick=function(){pick(k)};side.append(b)});
 dlg.querySelector(".hd .x").onclick=function(){location.reload()};pick(tab);

 // handlers
 $("#gl").value=g||"";$("#gs").onclick=function(){var v=parseInt($("#gl").value,10);if(isNaN(v)||v<0)return alert("Enter a goal number");save({goal:v}).catch(fail)};
 $("#bo").checked=!!(c.banner&&c.banner.on);$("#bx").value=(c.banner&&c.banner.text)||"";
 $("#bs").onclick=function(){save({banner:{on:$("#bo").checked,text:$("#bx").value.trim()}}).catch(fail)};
 $("#di").value=c.discord||"";$("#ip").value=c.server||"";
 $("#sd").onclick=function(){save({discord:$("#di").value.trim()}).catch(fail)};
 $("#si").onclick=function(){save({server:$("#ip").value.trim()}).catch(fail)};
 $("#ic").onchange=function(){var f=this.files[0];if(f)api("/file","PUT",f,f.type).then(function(r){return save({icon:r.id})}).catch(fail)};
 $("#rs").onclick=function(){save({icon:""}).catch(fail)};
 $("#add").onclick=function(){var f=$("#mp").files[0],ti=$("#ti").value,ar=$("#ar").value,b=this;if(!f||!ti||!ar)return alert("Pick an MP3 and fill in both names");b.disabled=true;
  api("/file","PUT",f,"audio/mpeg").then(function(r){return save({tracks:c.tracks.concat({id:r.id,title:ti,artist:ar})})}).catch(function(e){b.disabled=false;fail(e)})};
 $("#ma").onclick=function(){var n=$("#mn1").value.trim();if(!n)return alert("Type a mod name");save({mods:mods.concat({name:n,note:$("#mn2").value.trim()})}).catch(fail)};
 $("#gadd").onclick=function(){var f=$("#gp").files[0],b=this;if(!f)return alert("Pick an image");b.disabled=true;
  shrink(f).then(function(x){return api("/file","PUT",x,x.type)}).then(function(r){return save({gallery:(c.gallery||[]).concat({id:r.id,alt:$("#ga").value.trim()})})}).catch(function(e){b.disabled=false;fail(e)})};
 $("#tko").checked=!!c.ticker;$("#tks").onclick=function(){save({ticker:$("#tko").checked}).catch(fail)};
}

// Changelog from Modrinth
document.head.appendChild(el("style","",".cl{border-top:1px solid var(--line);padding:20px 0}.cl h3{margin:0 0 2px;font-size:24px}.cl small{color:var(--mute);font-weight:500}.cl ul{margin:10px 0 0;padding-left:20px}.cl li,.cl p{margin:4px 0;color:var(--mute);font-weight:500;overflow-wrap:anywhere}.cl strong{color:var(--ink)}.cl details{margin-top:6px}.cl summary{cursor:pointer;list-style:none;display:inline-flex;align-items:center;gap:8px;padding:6px 0;color:var(--acc);font-weight:700}.cl summary::-webkit-details-marker{display:none}.cl summary i{font-size:12px;transition:transform .2s}.cl details[open] summary i{transform:rotate(180deg)}.nw{margin-left:8px;padding:2px 8px;border-radius:99px;background:var(--acc);color:#000;font:700 11px Inter,system-ui,sans-serif;vertical-align:middle;letter-spacing:.5px}"));
function clean(s){return s.replace(/!?\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/[*_`~]/g,"").trim()}
function clBody(t){var d=el("div"),u=null;
 String(t||"").split(/\r?\n/).forEach(function(l){l=l.trim();if(!l){u=null;return}
  var m=l.match(/^[-*+]\s+(.*)/),h=l.match(/^#+\s+(.*)/);
  if(m){if(!u){u=el("ul");d.append(u)}var li=el("li");li.textContent=clean(m[1]);u.append(li)}
  else{u=null;var p=el("p");if(h){var s=el("strong");s.textContent=clean(h[1]);p.append(s)}else p.textContent=clean(l);d.append(p)}});
 return d}
get("https://api.modrinth.com/v2/project/the-lodge/version").then(function(v){
 v=v.filter(function(x){return x.changelog&&x.changelog.trim()}).sort(function(a,b){return new Date(b.date_published)-new Date(a.date_published)}).slice(0,3);
 if(!v.length)return;var fresh=Date.now()-new Date(v[0].date_published)<6048e5;
 var s=el("section","",'<h2 class="px">Changelog.</h2><p class="sub">What\u2019s new in The Lodge, straight from Modrinth.</p>');s.id="changelog";
 v.forEach(function(x,ix){var c=el("div","cl"),h=el("h3","px"),sm=el("small"),g=x.game_versions||[];
  h.textContent=x.version_number||x.name;if(fresh&&ix===0)h.append(" ",el("span","nw","New"));
  sm.textContent=new Date(x.date_published).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})+(g.length?" \u00b7 "+g[g.length-1]:"");
  var dt=el("details"),sy=el("summary","",'<span>Read more</span> <i class="fa-solid fa-chevron-down"></i>');
  dt.ontoggle=function(){sy.querySelector("span").textContent=dt.open?"Show less":"Read more";if(dt.open)ach("read")};
  dt.append(sy,clBody(x.changelog));c.append(h,sm,dt);s.append(c)});
 var a=el("a","btn",'All versions <i class="fa-solid fa-arrow-up-right-from-square"></i>');
 a.href="https://modrinth.com/modpack/the-lodge/changelog";a.target="_blank";a.rel="noopener";s.append(a);
 $("#stats").after(s);
 var n=el("a","","Changelog");n.href="#changelog";if(fresh)n.append(" ",el("span","nw","New"));$("#nav").insertBefore(n,$('#nav a[href="#twitch"]'))
}).catch(function(){});

// Sound effects (off by default)
var snd=false,AC=null;try{snd=localStorage.getItem("snd")==="1"}catch(e){}
function sfx(k){if(!snd)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime,d=k==="ach"?.2:.06;
 o.type="square";o.frequency.setValueAtTime(k==="on"?880:k==="ach"?660:520,t);if(k==="ach")o.frequency.setValueAtTime(990,t+.1);
 g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
var sb=el("button","mb");sb.id="snd";sb.style.fontSize="18px";
function sbi(){sb.innerHTML='<i class="fa-solid fa-'+(snd?"volume-high":"volume-xmark")+'"></i>';sb.setAttribute("aria-label",snd?"Turn sound effects off":"Turn sound effects on");sb.title=sb.getAttribute("aria-label")}
sbi();$(".bar").insertBefore(sb,$("#tg"));
sb.onclick=function(){snd=!snd;try{localStorage.setItem("snd",snd?"1":"0")}catch(e){}sbi();if(snd)sfx("on")};
document.addEventListener("click",function(e){var t=e.target;if(t&&t.closest&&t.closest("a,button,summary")&&!t.closest("#snd"))sfx("click")});

// Achievements
var ACH={fire:["Lit the campfire","Advancement made: you clicked the fire"],bottom:["Reached the bottom","Advancement made: you scrolled all the way down"],lights:["Flipped the lights","Advancement made: you switched the theme"],join:["Pulled up a log","Advancement made: you headed for the SMP"],read:["Bookworm","Advancement made: you read a changelog"]},got={},aq=[],busy=0;
try{got=JSON.parse(localStorage.getItem("ach")||"{}")}catch(e){}
document.head.appendChild(el("style","",".ac{position:fixed;z-index:70;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 22px);display:flex;gap:12px;align-items:center;max-width:calc(100vw - 28px);padding:10px 16px;border-radius:14px;background:var(--card);border:1px solid var(--acc);box-shadow:0 8px 28px #0005;transform:translate(-50%,160%);transition:transform .4s}.ac.on{transform:translate(-50%,0)}.ac i{color:var(--acc);font-size:22px}.ac b{display:block;font-size:15px}.ac span{display:block;font-size:13px;color:var(--mute);font-weight:500}.tkr{overflow:hidden;white-space:nowrap;background:var(--card);border-bottom:1px solid var(--line);font-size:13px}.trk{display:inline-flex;gap:36px;padding:8px 0;animation:tkm 40s linear infinite}.tkr:hover .trk{animation-play-state:paused}.trk span::before{content:'\u2605 ';color:var(--acc)}@keyframes tkm{to{transform:translateX(-50%)}}"));
function ach(k){if(got[k]||!ACH[k])return;got[k]=1;try{localStorage.setItem("ach",JSON.stringify(got))}catch(e){}aq.push(ACH[k]);nextAch()}
function nextAch(){if(busy||!aq.length)return;busy=1;var a=aq.shift(),t=el("div","ac",'<i class="fa-solid fa-trophy"></i><div><b></b><span></span></div>');t.setAttribute("role","status");
 t.querySelector("b").textContent=a[0];t.querySelector("span").textContent=a[1];document.body.append(t);
 setTimeout(function(){t.classList.add("on");sfx("ach")},50);setTimeout(function(){t.classList.remove("on")},3600);setTimeout(function(){t.remove();busy=0;nextAch()},4100)}
document.addEventListener("click",function(e){var t=e.target;if(!t||!t.closest)return;if(t.closest(".fire"))ach("fire");if(t.closest(".fbtn"))ach("join");if(t.closest("#tg"))ach("lights")});
addEventListener("scroll",function(){if(innerHeight+scrollY>=document.documentElement.scrollHeight-80)ach("bottom")},{passive:true});

// Lodge theme (matches lodgesmp.net)
document.head.appendChild(el("style","",`
:root[data-theme="dark"]{--bg:#0a0d18;--ink:#f3e5bd;--mute:#b9ab8c;--line:#3a2a1c;--acc:#ff9a3c;--card:#1b130e;--hd:#070a14;--pn:#1b130e;--pnb:#7e583a;--g:linear-gradient(180deg,#fff3c8 0%,#ffd47f 45%,#ff8a3d 100%);--hs:#3a1a08;--h2s:3px 3px 0 #000}
:root[data-theme="light"]{--bg:#dcc9a0;--ink:#2b1a0e;--mute:#6a5236;--line:#b89c6c;--acc:#c4540f;--card:#efe2c2;--hd:#2a1c12;--pn:#efe2c2;--pnb:#b98a52;--g:linear-gradient(180deg,#ffb23d 0%,#e0700f 55%,#b8480a 100%);--hs:#2b1a0e;--h2s:none}
img{image-rendering:auto}
:root[data-theme="dark"] body{background:radial-gradient(#fff7 1px,transparent 1.6px) 0 0/97px 97px,radial-gradient(#fff5 1px,transparent 1.6px) 41px 63px/151px 151px,var(--bg)}
header{background:var(--hd);border-bottom:4px solid #000;--ink:#f3e5bd;--line:#000;--card:#3a2818;color:#f3e5bd}
.logo{color:#f3e5bd;text-shadow:2px 2px 0 #000}
.logo img{border-radius:0;border:3px solid #000}
.tg{border:3px solid #000;border-radius:0;background:#3a2818;box-shadow:inset 0 0 0 2px #6b4a2f}
.tg::before{border-radius:0;top:2px;left:2px;height:32px;width:36px;background:#c98a4b;box-shadow:none}
.mb{border:3px solid #000;border-radius:0;background:#3a2818;box-shadow:inset 0 0 0 2px #6b4a2f;color:#f3e5bd}
nav a{border-top:2px solid #000}
.hero img{border-radius:4px;border:4px solid #000;box-shadow:6px 6px 0 #000}
.hero h1,.hero h1 em{background:var(--g);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}
.hero h1{filter:drop-shadow(4px 4px 0 var(--hs))}
.hero h1 b{background:none;-webkit-text-fill-color:var(--acc);color:var(--acc)}
h2{color:var(--ink);text-shadow:var(--h2s)}
main>section:not(#smp){position:relative;margin:28px 0;padding:22px 18px 20px!important;background:url(data:image/png;base64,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) 0 0/288px 288px,var(--pn);image-rendering:pixelated;border:4px solid #000;box-shadow:inset 0 0 0 2px var(--pnb),6px 6px 0 #000}
.smp{border:4px solid #000;border-radius:0;background:radial-gradient(circle at 18% 80%,#ff8a3d2e,transparent 60%),url(data:image/png;base64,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) 0 0/288px 288px,var(--pn);image-rendering:pixelated;box-shadow:inset 0 0 0 2px var(--pnb),6px 6px 0 #000;animation:none}
:root[data-theme="light"] main>section:not(#smp){background:var(--pn)}
:root[data-theme="light"] .smp{background:radial-gradient(circle at 18% 80%,#ff8a3d33,transparent 60%),var(--pn)}
.btn,.fbtn{border:3px solid #000;border-radius:0;font-family:"Pixelify Sans","Courier New",monospace;font-weight:700;letter-spacing:.3px;background:linear-gradient(180deg,#ff9a4d,#ff7a1f);color:#1a0d04;box-shadow:inset 0 3px 0 #ffc08a,inset 0 -4px 0 #c4540f,4px 4px 0 #000;animation:none}
.goal,.pill,.pl,.toast,.ac,.links a{border:3px solid #000;border-radius:0;background:var(--card);box-shadow:inset 0 0 0 2px var(--pnb),3px 3px 0 #000}
.goal{background:var(--card)}
.gm{border-radius:0;height:12px;background:#0d0805;border:2px solid #000;box-shadow:none}
.gm i{border-radius:0;background:linear-gradient(180deg,#ffb066,#ff7a1f);box-shadow:none}
.links{gap:12px}.links a{padding:12px 14px}
.vid{border:3px solid #000;border-radius:0;box-shadow:inset 0 0 0 2px var(--pnb),4px 4px 0 #000}
.gal a{border:3px solid #000;border-radius:0;box-shadow:3px 3px 0 #000}
.lv{border-radius:0;border:2px solid #000}
.row{border-bottom:2px dashed var(--line)}
.plat{border-top:2px dashed var(--line)}
.cl{border-top:2px dashed var(--line)}
.tkr{background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAIAAADajyQQAAAPvklEQVR42uWb23LkuHJFdyYA3kul0qU0XepjO8Kec/wB/v9/cXimHdMzc3rUquINQKYfwKKoa0vqtzajHiRyAQRIAsi9maR/fDgDmX3bAajqEkAco3MGEBAGLwZirRViAKwC1Rf44AOAezwgxO2hw3Gr6nLen5gQAgDrLBQAex9NZgCkUk1VQiOIlnwE545f4M35qjm0rcszY4wxDMAQX3/crE6q29tby8YL2JA1pBAFQ/kFntk+4EXRtb3LnDluQz8Y68BMJNZQVA2CzBpQ2F1frk7Kw34AAQCIjDF91zuXK9OSzy2/zDOAuqqYiZk+7jYfdxtCDH4MftztrgBYSwCTyEk1Xek38QwqyyLx6VeWBYNY5aQqSQRgawnAbneV6iHEVHPi66pKN+pNvDlb1yAw2X/5eHa42UOl7cbDYSgLF0M4PTtpbw8ErqqciMYxKNNbeSJK/Om62u89MUAgaJ45Y20Yo4Hsri/GrlfR33+/BZA77tv+cnu633uwvof/+foSgILOausy++c/byNZAEaDkpCygoUYEAAAp3HyPh7APw+BoMfhNjGsQpBUfK7t/Gzlx/BufupYuteURhFAECU2hKoqb/edECtocYI7HoCCX8nPE8a8JYxVVk3Ztl1UkEqqMNX8Sn5q84JnkuliRDKX2/V2uwIQiQ1Bmf04rpoSkNRKFSUBKwAk/nK7fj0fyQBgBQlUFABBAVk1pR9HZTaESAwg1fx6frtdHXkBQHJ8VFjUqA7t+PWvNvXNKzJiKC0vWNf105UTJTzimV7mCZratzx0vBeUMXlFauXXv9qhHb/BEz/gjSofefq37Sa3DFUAReYGPypYCApjNAIQAsBQBgkA74NznMoXufUhRkk3yBAi60v89GwweS/OWQBHTFLBuRLDcNb0Q3iBT09B4gmSu6wffZr0hyCcChS5BQDSqq6EsN3UV5siDYkY1fswN2vmQ4wAirKYedZv8CHGdKKplUDqeYwqxKy42hTbTS2EoiwAvMwDd3xVVyCdO+Kctes6B+DHscjtvh3Wawfg9ma/WjfTBRb1wwggt3bV5AwRsB/Hpsr37XB+al/PJ2Bdl2nn7X4YwuiH0eWZMVO7b2/2AFnSm3ZIRV7DA9gf+VVTAjCnpYPqMHrLtqwLAKMPQSkzPIyqBCYiZj96JfIxxhCXvIDCGKKSe8QTOMQQFjxAg/cE9IPvh+C9jN67PLPGEBGBnKHDEAmwzhVFplFnvh3DGKIfH/K3YwSQO7vkh2Gkn68v+d60LGmyNqqqUGKQqGgauyk4fI4XsNI0Qyz5B0XkOL+k0K4sC2JSECkxJNI0oc9r4FxkyUOZVIjwHE//9fePt/shTY+VA4A2BIArO3G9F1lMdes6f5YnBdCP+iRPKgCUmCGrJr85DIslDkVGaa5rgwBSWQug9WmNf4p3U/Oe43nsWkBAAhIfw77rrWEiAem+61V8kdF8vbeb8iW+HTSG53hlKCPNaWPXbjflslcaw74dQEok1vC+630M6SxP8+L3Xf8Cz2nQxxjbQ+eVsyIb+zGt2s7yYYg+xGMsAwDfw7eHLsY475wfHB/iYYjOclpbx37Miswrfw9vassR6LsRgMucKCTCGBOigEhEYhRmViIAXTd23fBuHkAM0TgzdEPbhcQQpuWBjQlRAY4RYJ5m9vfy5rRpum5IeskxE8A86av91wOMCUd9JSpKLErv5o96zBubgRm401fWGVbZXV8kfcUAAUr0bp4ZVJdlUjK7683u+k5ffbi+ZL3TV6uqYMVSX72Vv6/HsKqKWV+x4sP15ayvUs3v4+uyZJC5OKmJwOC//e181ldt25d59kBfMdE4RmXM+uqt/H09hiK3j/XVH398BWipr97EH24HItCsx6C8acysrxSUYrDjsvCSHgvkALyGf0GPzeuPwgCw6l/WY0ueoLMe+7KPKUZ9Qo+lVYgBNlwXedJXeLQlPs765xX8Yz02H1o15aEfJMo8nxqVx3rsOT7Fwff02GK15lmPscIQnMaxa1dNOV+hexEH7OV2/dNl4vkRL4vLPHXpeNZ7R1Mrx651Gg2BlQH8dLm63K4F9rleLXjMemx5Fe7u2IOLyhA2DCBEPLexTiEVlBnCFgBCmATLQmUc/07rzlOHrBUAEiBgkKQQSejZU1uT1LGkGOjx48DLVm63q+12BQgJDIFESGRd54AgBQ6LHwm22zrd4RQuTXzjphuSejIXmfsz/zvtlHXjUtm5qu12td3WJHh8XkDWdZ54Q+niSGr5MiK9d8dS149jLORsirL4uu+SYfLUlh6qdIeRsxZlcXM4HB8hXo74+6XuHWWEdV33XT/IfBNTtfzkWY2Gk6bsu36QmM6VpOA95vykTrPWaZ2vm6ztvJAhqIKDmtEHgJQIEICWpsppna+b/NCHNC8pMPHKSgzokSeAEl9ktvdCoEVVCjApDT56NZqcEhgCtpvaGtP7B8+jAETAkafEM/TyrFryUy9JabWu/BguzmqjEeDtpt5uyt3unCBpcVxVGStSXTO/3dSE1/KrdUWampIW3Cwt4gTZ7c63m3K7qQEmxO2m9mN4JW80Xpzd4yeXSkWj9798+rNeN1lZQDWF0llZfPr0WzK3Dm3PRJNCvs+zvJb/5dOf0XsVhQgAJjq0fbLZPn36LSuLJAhYNCuLet28koc+5ElA//Hhout6lzlrjCEliCptr04AfP79C9R6UWOMI4kCIU4i8n18sjH86JNYZBXD8MoxRscECtvLDYDPv30lUgVHpffzP19fPhTIEolUSQC7eNuyCCPey6dtksB36xju3p4gkLIqCZuHkvmNPG83paWYF1l6lK1BiFHBhS1IxUDy7G6K227K7+EB5EVmKab9M5Zn1kBIpbCFgkOM1kyD8908397sFWyMqerSGU2iTRkg9UHyzDprlrPS9/BVXRpjFHx7s18yzpo8sz4ISJWRxKsz+j28+defNsMYFQagwlCWGR9Ewc5Q5qxhHkYvZI527NjUxTBGISblt/IAKYGhTV18uemScFQiiSFzNnMWgI8ElapwBuzjm3mACNLUBf1jdw7wFJhAoFGYFMaozgtl1LtBNQU7j3iCpgjrBf4Y7EgKxOYhYaZ1MjnQRIgsCjJ3Z3mGB5JL9QTPbLlwzAjWSl1ndTN5Jqsmn5xg1WT6uswp6EmeoMl4fcADWPLWCiMUjtnyDIQYo07O7rrOk0ipm7KusyWvoMd8auSTPOMH3X7YR9H8+4fNMIYULpSOrOUoClCZkTVkDccYlI3LnMscq6ybfBiDEBFoyVfu2zwAJWXIusnHMdgsc5kjIkYoMmsNOUNBlKFFZi2zl2/w9hGftPy6yblPSycJSEaVfTtwMkCBfTv4EPPMzULz4qxOPEHfwYOmF4J911+c1bOeyDPnQ9y3AwAiYcP7dhj1PXySMX3X82rdEGQyQCPdGaBKzvIwBn9faX4PnwxNgtw3QOFDHMbgLEPpzgCN9D38DxtSmbOmSkFqnmUGyogAba/WdV0e2tayiSBi40ihqkRzUPsO3jlLTMMwWmuJiFUsI4IFyAynoLaui8NhYAgBxrp38zwZmkrEurs+/3B9CUCCSJDd7goUHBMromLVlEl7v5snVlYqyyJp3lVTRgUrUqi+212legB8uL7cXZ+/m2eQOVvXRMRsP15vJgO09/s+1mVKSDnd3x4ArutcAe+jMhNhye8Hf3gdf7Kq9odkgDIDzpnMWe8jIe6ut2PXA/j8pVNCYblv+4vL09fwdExgWfCLBJbTOssz/uOfh/TGerImIdDZAOX71kCWZ/z5yyG9EX8ND+Cvw3g//0MmA5QgmGzWVOF2Uw+jvJJPInrJ/+hmTjp2ta3rOt+3IwlbJgGNPtZ1NXgPNZhMmOlHqj9tm6Yu9m0gIQKBMPrY1PXgw5QRATq2b1l2sYcA6EldH9p+EiFKIPrpctXU+WHvH5UlUDxpqsQzpTQ0vdqumjprD37OM/l/YJgebcpVsp2TZe00ruv8SYsbykfDVBhiWCa+cXcWN8mdoX0MC6Y9x79ZZd24VNawpEgvGaZ3Nuv9wbKu84mn1CU5tvwpw/QHeylxHGPKp41rmrLrBiWjYEAhOo4hiVZAFh4oFLRpsqYp+24QsngdX2S288tsq4kh6DgGFT2+RmKr8fxs5Qy/hicQY+L7ESl5gVnBClKp140fw/nZiiVa9dtNfXFW767vDNB1Xc7mOCnNvJHwSr5eN3eGpmJdl3cG6PX5xVm93dRWvZHpZdcreZa44CX1yJw3NYCg8eZre7k9Nc7efm23V2ticnn+6dc/IwBiDd5Y632EQlXlXfzN11ZVCMRKRHDO9F0fQQI93HanZycKSSHS6flJVmT//T9/vJUXKKf0xdkwTdlPAFRx/XED4H9//T0Sey/OsTUcogB3Bug7+Ck2PxqggCQsFTEqKUD79ZcvyUQeQng//5+7TQB17fjKdHOCvJufovsqs9B5oH8zPf19PJ+frQxoNjStAVEEpMhMelV1NEAn4fidfF5kBnR+tpqF41yEVIrMAEIUZ2/y3fzkRU4GKMmdAQr4IHVunDXL5e57+GRozjvn2dtZU+fGB0nr9mSAknwP/8Mmif2waX3sSIqMCKFwXNdZXReAEOK6cURIvVoYoPKYZxWTIilI6lXic5exiiOp3MQXjgmhcuRIWCV3WTJAUyo0Q9aNMxpZpa6Lus4SX2TkSACZDVMVBQkR1o0jROAJ3lZVOQd/Nzf79boBULK6zAIDwCHGlK2aW7uqp1TYmT8/rYWe5p01c+rs8a0s8sy5LMuzKRVWyPlhRJ45toC4zOam74Qs6Z9/HZoqf8ADeMCXXd8JAbi52c+8y2BvDgOrFJnphzCn7S5dIWZyeeZsJiTHB10qZ1IOblB6PQ+gqfKbQzc9NgRns1Rk6Wp1Xw5BKeUcv5JPNfdDKHKbgtUfNz09M9NiCjJ5bvLMTakbiIWzhbPrupxVRnvoMmNZOYKFTXobNvOVMy/zwiaCWTkzdvqijASQdV0WzlZushi221V6A/YyXzg783nm8tyATBIQmTnO6cIUifIqOzmtPn++BeAIo0qawZeW4BTUMike8aIv8wqaHcL50Bwmj6KOAODz59uT0yqvsm/wKg/4SCRH/of9aOcugSXpq64bhIwSs0ZB9OOUwELP6LGuG1/PP9ZjdNRXfhwFkRSRrBIx5Ek99jz/UL/xY33FEpPCudisP1xf3tdX8j38fX0lS3314fryYrNe1vZIj72NNxdNTYqo4b6+Onmsr5xz4xig9Fb+GT2meea6x/qqyR/oMYMpMHkb//cPl+lj0vnbGJJJX3369BvUDmHSV1FElUnwJv4FPUYkhid9NX1MurtK+mqKqn1IK3JdVcp4E08/6ufC/wfs1m4InmZbXwAAAABJRU5ErkJggg==) 0 0/288px 288px,var(--pn);image-rendering:pixelated;border-bottom:3px solid #000;box-shadow:inset 0 -2px 0 var(--pnb)}
footer{border-top:4px solid #000;color:var(--mute)}
`));
})();