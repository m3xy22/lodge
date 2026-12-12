/* Site features + admin panel. Open the site with #admin on the end to manage it. */
(function(){
var API=window.API||"https://lodge-workerjs.blazedoutdoorstv.workers.dev",cfg={tracks:[]},code="";
var $=function(i){return document.getElementById(i)};
var furl=function(id){return API+"/f/"+id};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
function el(t,css,html){var e=document.createElement(t);if(css)e.style.cssText=css;if(html!=null)e.innerHTML=html;return e}
function api(path,opt){opt=opt||{};opt.headers=Object.assign({Authorization:code},opt.headers||{});
 return fetch(API+path,opt).then(function(r){return r.json().then(function(d){if(!r.ok)throw new Error(d.error||"Error");return d})})}

/* ---------- public site ---------- */
var css=el("style",null,".gl{margin:0 0 28px}.gl .bar2{height:14px;border-radius:7px;background:var(--card);border:1px solid var(--line);overflow:hidden}.gl .bar2 i{display:block;height:100%;background:var(--acc);width:0;transition:width 1s}.gl span{display:block;color:var(--mute);font-size:14px;margin-bottom:6px}.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}.chip{padding:8px 14px;border-radius:999px;background:var(--card);border:1px solid var(--line);font-size:15px}.chip small{color:var(--acc);margin-left:6px;font-weight:700}#bn{background:var(--acc);color:#000;text-align:center;padding:9px 14px;font-size:14px;font-weight:700}#srv{color:var(--mute);margin:0 0 20px;font-size:15px}#srv b{color:var(--acc)}");
document.head.appendChild(css);
var f=document.querySelector("footer");if(f){var sp=el("span");sp.id="views";f.appendChild(sp)}
var sh=function(k){return !(cfg.show&&cfg.show[k]===false)};
var HIDE={chat:"#lb-chat",bits:"#lb-bits",gifts:"#lb-gift",twitch:"#twitch,a[href='#twitch']",stats:"#stats,a[href='#stats']",links:"#links,a[href='#links']",theme:"#tg",hero:".hero p,.hero .down"};
function showCss(){
 var r="";Object.keys(HIDE).forEach(function(k){if(!sh(k))r+=HIDE[k]+"{display:none!important}"});
 if(!sh("float"))r+=".hero img{animation:none!important}";
 var o=$("sh-css");if(!o){o=el("style");o.id="sh-css";document.head.appendChild(o)}o.textContent=r}
function maint(){
 var m=cfg.maint||{},o=$("mt");
 if(m.on&&location.hash!="#admin"){if(!o){o=el("div","position:fixed;inset:0;z-index:45;background:var(--bg);color:var(--ink);display:grid;place-items:center;text-align:center;padding:30px");o.id="mt";document.body.appendChild(o)}
  o.innerHTML='<div><div style="font-size:54px">🛠️</div><h2 class="px">Maintenance</h2><p class="sub" style="margin:0 auto">'+esc(m.text||"Back soon.")+'</p></div>'}
 else if(o)o.remove()}
function apply(){
 showCss();maint();
 if(cfg.icon){document.querySelectorAll("[data-i]").forEach(function(e){e.src=furl(cfg.icon)});
  var li=document.querySelector('link[rel=icon]');if(li)li.href=furl(cfg.icon)}
 if(cfg.discord)document.querySelectorAll('a[href*="discord"]').forEach(function(a){a.href=cfg.discord});
 var s=cfg.socials||{};[["tiktok","tiktok"],["twitch","twitch"],["instagram","instagram"]].forEach(function(k){
  if(s[k[0]])document.querySelectorAll('a[href*="'+k[1]+'"]').forEach(function(a){a.href=s[k[0]]})});
 var v=$("views");if(v)v.textContent="";if(v&&cfg.views&&sh("views"))v.textContent=" · "+cfg.views.toLocaleString()+" visits";
 /* banner */
 var b=$("bn");if(cfg.announce&&cfg.announce.on&&cfg.announce.text){if(!b){b=el("div");b.id="bn";document.body.insertBefore(b,document.body.firstChild)}b.textContent=cfg.announce.text}else if(b)b.remove();
 /* leaderboards */
 if(window.board){[["lb-chat","chat","msgs"],["lb-bits","bits","bits"],["lb-gift","gifts","subs"]].forEach(function(x){if(cfg[x[1]]&&cfg[x[1]].length)window.board(x[0],cfg[x[1]],x[2])})}
 /* goal bar */
 var tl=document.querySelector(".tl"),tot=document.querySelector(".tot"),g=$("goal");
 if(!sh("goal")&&g){g.remove();g=null}
 if(tl&&tot&&cfg.goal>0&&sh("goal")){var n=+tot.dataset.n,pc=Math.min(100,Math.round(n/cfg.goal*100));
  if(!g){g=el("div");g.className="gl";g.id="goal";tl.parentNode.insertBefore(g,tl.nextSibling)}
  g.innerHTML='<span>Download goal: '+n+' / '+cfg.goal+' ('+pc+'%)</span><div class="bar2"><i></i></div>';
  setTimeout(function(){g.querySelector("i").style.width=pc+"%"},100)}
 /* mods */
 var ms=$("mods"),tw=$("twitch");
 if(cfg.mods&&cfg.mods.length&&tw&&sh("mods")){if(!ms){ms=el("section");ms.id="mods";ms.className="rv in";tw.parentNode.insertBefore(ms,tw)}
  ms.innerHTML='<h2 class="px">Mod list.</h2><p class="sub">What is inside The Lodge.</p><div class="chips">'+cfg.mods.map(function(m){return'<span class="chip">'+esc(m.name)+(m.tag?'<small>'+esc(m.tag)+'</small>':'')+'</span>'}).join("")+'</div>'}
 else if(ms)ms.remove();
 fx();buildPlayer();server()}
fetch(API+"/open",{method:"POST"}).then(function(r){return r.json()}).then(function(d){cfg=Object.assign(cfg,d);apply()}).catch(function(){});

/* server status line (public) */
function server(){
 if(!cfg.server||!sh("server")){var o=$("srv");if(o)o.remove();return}
 fetch(API+"/status").then(function(r){return r.json()}).then(function(d){if(!d.configured)return;
  var s=$("srv"),h=document.querySelector(".hero p");if(!s&&h){s=el("p");s.id="srv";h.parentNode.insertBefore(s,h.nextSibling)}
  if(s)s.innerHTML=esc(d.name||"Server")+' · <b>'+(d.online?"Online":"Offline")+'</b>'+(d.online?' · '+d.players.online+'/'+d.players.max+' players':'')}).catch(function(){})}

/* falling effects */
var cv,fxRaf,parts=[];
function fx(){
 var on=[];var o=cfg.fx||{};if(o.snow)on.push("❄️");if(o.leaves)on.push("🍂");if(o.hearts)on.push("❤️");
 cancelAnimationFrame(fxRaf);
 if(!on.length||matchMedia("(prefers-reduced-motion:reduce)").matches){if(cv){cv.remove();cv=null}return}
 if(!cv){cv=el("canvas","position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:5");document.body.appendChild(cv)}
 var c=cv.getContext("2d");
 function size(){cv.width=innerWidth;cv.height=innerHeight}size();onresize=size;
 parts=[];for(var i=0;i<36;i++)parts.push(mk(on,true));
 (function loop(){c.clearRect(0,0,cv.width,cv.height);
  parts.forEach(function(q,i){q.y+=q.v;q.x+=Math.sin((q.y+q.p)/40)*.6;if(q.y>cv.height+30)parts[i]=mk(on,false);
   c.font=q.s+"px serif";c.globalAlpha=.85;c.fillText(q.c,q.x,q.y)});
  fxRaf=requestAnimationFrame(loop)})()}
function mk(on,any){return{c:on[Math.floor(Math.random()*on.length)],x:Math.random()*innerWidth,y:any?Math.random()*innerHeight:-20,v:.5+Math.random()*1.2,s:12+Math.random()*14,p:Math.random()*100}}

/* music */
var au=new Audio(),ti=0,pb;au.preload="none";au.onended=function(){go(1)};
function go(d){var n=cfg.tracks.length;if(!n)return;ti=(ti+d+n)%n;au.src=furl(cfg.tracks[ti].id);au.play();label()}
function label(){if(pb){pb.textContent=au.paused?"▶":"❚❚";pb.title=cfg.tracks[ti]?cfg.tracks[ti].name:""}}
function buildPlayer(){
 if(!cfg.tracks||!cfg.tracks.length||!sh("music")){if(pb){pb.remove();pb=null;au.pause()}return}
 if(pb)return;
 pb=el("button","position:fixed;z-index:25;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);width:48px;height:48px;border-radius:50%;border:1px solid var(--line);background:var(--btn);color:var(--btni);font:700 16px Inter,sans-serif;cursor:pointer;box-shadow:0 6px 20px #0004","▶");
 pb.setAttribute("aria-label","Play music");
 pb.onclick=function(){if(!au.src)return go(0);au.paused?au.play():au.pause()};
 pb.ondblclick=function(){go(1)};
 au.onplay=au.onpause=label;document.body.appendChild(pb)}

/* ---------- admin panel ---------- */
var AC=".a-wrap{position:fixed;inset:0;z-index:50;background:#0b0e1a;color:#e8ebf7;overflow:auto;font:600 15px/1.45 Inter,system-ui,sans-serif;padding:calc(env(safe-area-inset-top,0px) + 14px) 14px calc(env(safe-area-inset-bottom,0px) + 30px)}"+
".a-in{max-width:920px;margin:0 auto;display:grid;grid-template-columns:200px 1fr;gap:16px}@media(max-width:700px){.a-in{grid-template-columns:1fr}}"+
".a-side{background:#161a2c;border:1px solid #232845;border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:4px;align-self:start}@media(max-width:700px){.a-side{flex-direction:row;overflow-x:auto}}"+
".a-side button{display:flex;gap:10px;align-items:center;padding:11px 12px;border:0;border-radius:10px;background:none;color:#9aa3c7;font:inherit;cursor:pointer;white-space:nowrap;text-align:left}.a-side button.on{background:#223063;color:#fff}"+
".a-card{background:#161a2c;border:1px solid #232845;border-radius:16px;padding:18px;margin-bottom:14px}.a-card h3{margin:0 0 12px;font-size:17px}.a-card h4{margin:14px 0 6px;font-size:14px;color:#9aa3c7}"+
".a-in input[type=text],.a-in input[type=password],.a-in input[type=number],.a-in textarea,.a-in input[type=file]{width:100%;padding:12px;border-radius:10px;border:1px solid #2a3050;background:#1d2238;color:#e8ebf7;font:inherit;margin:4px 0 10px;outline:0}.a-in textarea{min-height:110px;font-family:ui-monospace,Menlo,monospace;font-size:13px}.a-in input:focus,.a-in textarea:focus{border-color:#4a7dff;box-shadow:0 0 0 3px #4a7dff44}"+
".a-b{padding:11px 20px;border-radius:10px;border:0;background:#4a7dff;color:#fff;font:700 15px Inter,sans-serif;cursor:pointer;margin:2px 8px 2px 0}.a-b.g{background:#232845;color:#cfd5f2}.a-b.r{background:#f06a6a}"+
".a-tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}.a-tile{display:flex;align-items:center;gap:10px;padding:12px;border-radius:10px;background:#1d2238;border:1px solid #2a3050;cursor:pointer}.a-tile.on{background:#223063;border-color:#4a7dff}.a-tile input{display:none}.a-tile .ck{margin-left:auto;width:20px;height:20px;border-radius:5px;border:2px solid #3a4370;display:grid;place-items:center;font-size:13px}.a-tile.on .ck{background:#4a7dff;border-color:#4a7dff}"+
".a-chip{display:inline-flex;gap:6px;align-items:center;padding:6px 12px;border-radius:999px;background:#1d2238;font-size:14px;margin:0 6px 8px 0}.a-ok{color:#4ade80}.a-bad{color:#f06a6a}"+
".a-row{display:flex;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid #232845}.a-row span{flex:1;overflow-wrap:anywhere}.a-msg{min-height:20px;color:#9aa3c7;margin:0 0 10px}"+
".a-chart{display:flex;align-items:flex-end;gap:4px;height:110px}.a-chart div{flex:1;background:#4a7dff;border-radius:4px 4px 0 0;min-height:2px}";
var panel,pbody,tabName="overview",TABS=[["overview","📊","Overview"],["toggles","🎛️","Toggles"],["looks","🎨","Looks"],["music","🎵","Music"],["content","📝","Content"],["security","🔒","Security"]];
function openPanel(){
 if($("adm"))return;
 var st=el("style",null,AC);st.id="adm-css";document.head.appendChild(st);
 panel=el("div",null);panel.className="a-wrap";panel.id="adm";document.body.appendChild(panel);maint();login()}
function closePanel(){panel&&panel.remove();var s=$("adm-css");s&&s.remove();panel=null;code="";if(location.hash=="#admin")history.replaceState(null,"",location.pathname);maint()}
function login(){
 panel.innerHTML='<div class="a-in" style="grid-template-columns:1fr;max-width:420px;margin-top:10vh"><div class="a-card"><h3>Admin login</h3><input type="password" id="ac" placeholder="Admin code"><button class="a-b" id="ago">Log in</button><button class="a-b g" id="ax">Close</button><p class="a-msg" id="am"></p></div></div>';
 $("ax").onclick=closePanel;
 var go2=function(){code=$("ac").value;api("/admin").then(function(c){cfg=Object.assign(cfg,c);shell()}).catch(function(e){$("am").textContent=e.message})};
 $("ago").onclick=go2;$("ac").onkeydown=function(e){if(e.key=="Enter")go2()}}
function shell(){
 panel.innerHTML='<div class="a-in"><div class="a-side" id="aside"></div><div id="abody"></div></div>';
 var s=$("aside");TABS.forEach(function(t){var b=el("button",null,'<span>'+t[1]+'</span>'+t[2]);b.dataset.t=t[0];b.onclick=function(){tabName=t[0];render()};s.appendChild(b)});
 var o=el("button",null,"<span>✖</span>Close");o.onclick=closePanel;s.appendChild(o);
 pbody=$("abody");render()}
function msg(t){var m=$("am");if(m)m.textContent=t}
function save(o,m){return api("/admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)}).then(function(c){cfg=Object.assign(cfg,c);apply();msg(m||"Saved ✓")}).catch(function(e){msg(e.message)})}
function upload(file){return api("/file",{method:"PUT",headers:{"Content-Type":file.type},body:file})}
function render(){
 document.querySelectorAll("#aside button").forEach(function(b){b.className=b.dataset.t==tabName?"on":""});
 pbody.innerHTML='<p class="a-msg" id="am"></p>';var d=el("div");pbody.appendChild(d);
 ({overview:ovw,toggles:toggles,looks:looks,music:music,content:content,security:security})[tabName](d)}

function ovw(d){
 d.innerHTML='<div class="a-card"><h3>'+esc(cfg.serverName||"Server")+'</h3><div id="sv">Checking…</div><p style="color:#9aa3c7;font-size:13px;margin:8px 0 0">Status only. Stop and Restart need your host\'s API.</p></div>'+
 '<div class="a-card"><h3>Visits</h3><p style="margin:0 0 12px">All time: <b>'+(cfg.views||0).toLocaleString()+'</b></p><div class="a-chart" id="ch"></div><p style="color:#9aa3c7;font-size:13px;margin:6px 0 0">Last 14 days</p></div>';
 var days=cfg.days||{},ks=[],i,t=new Date();for(i=13;i>=0;i--){var x=new Date(t-i*864e5).toISOString().slice(0,10);ks.push(x)}
 var mx=Math.max.apply(null,ks.map(function(k){return days[k]||0}).concat(1));
 $("ch").innerHTML=ks.map(function(k){return'<div title="'+k+': '+(days[k]||0)+'" style="height:'+Math.round((days[k]||0)/mx*100)+'%"></div>'}).join("");
 if(!cfg.server){$("sv").innerHTML='<span class="a-chip">Not set. Add a server address in the Content tab.</span>';return}
 fetch(API+"/status").then(function(r){return r.json()}).then(function(s){if(!$("sv"))return;
  $("sv").innerHTML='<span class="a-chip '+(s.online?"a-ok":"a-bad")+'">● '+(s.online?"Online":"Offline")+'</span><span class="a-chip">👥 '+s.players.online+'/'+s.players.max+' players</span>'+(s.version?'<span class="a-chip">🎮 '+esc(s.version)+'</span>':'')}).catch(function(){})}

function looks(d){
 var fxo=cfg.fx||{},an=cfg.announce||{};
 d.innerHTML='<div class="a-card"><h3>Falling effects</h3><div class="a-tiles">'+[["snow","❄️","Snow"],["leaves","🍂","Leaves"],["hearts","❤️","Hearts"]].map(function(x){return'<label class="a-tile'+(fxo[x[0]]?" on":"")+'"><input type="checkbox" data-fx="'+x[0]+'"'+(fxo[x[0]]?" checked":"")+'><span>'+x[1]+'</span>'+x[2]+'<span class="ck">'+(fxo[x[0]]?"✓":"")+'</span></label>'}).join("")+'</div><button class="a-b" id="fxs">Apply</button></div>'+
 '<div class="a-card"><h3>Announcement banner</h3><label class="a-tile'+(an.on?" on":"")+'" id="ant"><input type="checkbox" id="ano"'+(an.on?" checked":"")+'><span>📣</span>Show banner<span class="ck">'+(an.on?"✓":"")+'</span></label><input type="text" id="ant2" placeholder="New update out!" value="'+esc(an.text)+'" style="margin-top:10px"><button class="a-b" id="ans">Save banner</button></div>'+
 '<div class="a-card"><h3>Site icon</h3><input type="file" id="ai" accept="image/*"><button class="a-b" id="ais">Upload icon</button></div>';
 d.querySelectorAll(".a-tile").forEach(function(t){t.onclick=function(e){e.preventDefault();var i=t.querySelector("input");i.checked=!i.checked;t.classList.toggle("on",i.checked);t.querySelector(".ck").textContent=i.checked?"✓":""}});
 $("fxs").onclick=function(){var o={};d.querySelectorAll("[data-fx]").forEach(function(i){o[i.dataset.fx]=i.checked});save({fx:o})};
 $("ans").onclick=function(){save({announce:{on:$("ano").checked,text:$("ant2").value.trim()}})};
 $("ais").onclick=function(){var f=$("ai").files[0];if(!f)return;msg("Uploading…");
  upload(f).then(function(r){var old=cfg.icon;return save({icon:r.id}).then(function(){if(old)api("/file?id="+old,{method:"DELETE"})})}).catch(function(e){msg(e.message)})}}

var SHOW=[["music","🎵","Music player button"],["goal","🎯","Download goal bar"],["mods","🧩","Mod list"],["server","🟢","Server status line"],["views","👁️","Visit counter (footer)"],["stats","📊","Modpack stats section"],["twitch","🟣","Twitch section"],["chat","💬","Top chatters board"],["bits","💎","Bits leaders board"],["gifts","🎁","Top gifters board"],["links","🔗","Find me section"],["theme","🌗","Dark/light toggle"],["float","🪄","Floating hero icon"],["hero","👋","Hero text and scroll link"]];
function toggles(d){
 var fxo=cfg.fx||{},an=cfg.announce||{},mt=cfg.maint||{};
 var items=[["fx:snow","❄️","Snow",fxo.snow],["fx:leaves","🍂","Leaves",fxo.leaves],["fx:hearts","❤️","Hearts",fxo.hearts],["ban","📣","Announcement banner",an.on],["mt","🛠️","Maintenance mode",mt.on]].concat(SHOW.map(function(x){return["show:"+x[0],x[1],x[2],sh(x[0])]}));
 d.innerHTML='<div class="a-card"><h3>Toggles</h3><p style="color:#9aa3c7;margin:0 0 12px;font-size:13px">Changes go live as soon as you tap.</p><div class="a-tiles">'+items.map(function(x,i){return'<div class="a-tile'+(x[3]?" on":"")+'" data-k="'+x[0]+'"><span>'+x[1]+'</span>'+x[2]+'<span class="ck">'+(x[3]?"✓":"")+'</span></div>'}).join("")+'</div></div>'+
 '<div class="a-card"><h3>Maintenance message</h3><input type="text" id="mtt" value="'+esc(mt.text||"")+'"><button class="a-b" id="mts">Save message</button></div>';
 d.querySelectorAll(".a-tile").forEach(function(t){t.onclick=function(){
  var k=t.dataset.k,on=!t.classList.contains("on"),p=k.split(":");t.classList.toggle("on",on);t.querySelector(".ck").textContent=on?"✓":"";
  var o;if(p[0]=="fx"){var n=Object.assign({},cfg.fx);n[p[1]]=on;o={fx:n}}
  else if(p[0]=="show"){var n2=Object.assign({},cfg.show);n2[p[1]]=on;o={show:n2}}
  else if(k=="ban")o={announce:Object.assign({},cfg.announce,{on:on})};
  else o={maint:Object.assign({},cfg.maint,{on:on})};
  save(o,"Saved ✓")}});
 $("mts").onclick=function(){save({maint:Object.assign({},cfg.maint,{text:$("mtt").value.trim()})})}}

function music(d){
 var t=(cfg.tracks||[]).map(function(x,k){return'<div class="a-row"><span>'+esc(x.name)+'</span><button class="a-b r" data-d="'+k+'">Delete</button></div>'}).join("")||'<p style="color:#9aa3c7">No songs yet.</p>';
 d.innerHTML='<div class="a-card"><h3>Songs</h3>'+t+'</div><div class="a-card"><h3>Add songs (MP3, under 20 MB)</h3><input type="file" id="m3" accept="audio/mpeg" multiple><button class="a-b" id="m3s">Upload</button></div>';
 $("m3s").onclick=function(){var fs=[].slice.call($("m3").files);if(!fs.length)return;msg("Uploading…");var add=(cfg.tracks||[]).slice();
  fs.reduce(function(pr,f){return pr.then(function(){return upload(f).then(function(r){add.push({id:r.id,name:f.name.replace(/\.mp3$/i,"")})})})},Promise.resolve())
   .then(function(){return save({tracks:add})}).then(render).catch(function(e){msg(e.message)})};
 d.querySelectorAll("[data-d]").forEach(function(b){b.onclick=function(){var k=+b.dataset.d,x=cfg.tracks[k];
  api("/file?id="+x.id,{method:"DELETE"}).then(function(){var n=cfg.tracks.slice();n.splice(k,1);ti=0;au.pause();au.removeAttribute("src");return save({tracks:n},"Deleted")}).then(render).catch(function(e){msg(e.message)})}})}

function lines(a){return(a||[]).map(function(x){return x.name+", "+x.count}).join("\n")}
function parse(s){return s.split("\n").map(function(l){var m=/^\s*(.+?)[,\s:]+(\d[\d,]*)\s*$/.exec(l);return m?{name:m[1].trim(),count:+m[2].replace(/,/g,"")}:null}).filter(Boolean)}
function content(d){
 var so=cfg.socials||{};
 d.innerHTML='<div class="a-card"><h3>Leaderboards</h3><p style="color:#9aa3c7;margin:0 0 6px;font-size:13px">One per line: name, number</p><h4>Top chatters</h4><textarea id="lc">'+esc(lines(cfg.chat))+'</textarea><h4>Bits leaders</h4><textarea id="lb2">'+esc(lines(cfg.bits))+'</textarea><h4>Top gifters</h4><textarea id="lg">'+esc(lines(cfg.gifts))+'</textarea><button class="a-b" id="lbs">Save leaderboards</button></div>'+
 '<div class="a-card"><h3>Links</h3><h4>Discord</h4><input type="text" id="ld" value="'+esc(cfg.discord)+'"><h4>TikTok</h4><input type="text" id="lt" value="'+esc(so.tiktok)+'"><h4>Twitch</h4><input type="text" id="lw" value="'+esc(so.twitch)+'"><h4>Instagram</h4><input type="text" id="li" value="'+esc(so.instagram)+'"><button class="a-b" id="lks">Save links</button></div>'+
 '<div class="a-card"><h3>Download goal</h3><input type="number" id="gn" min="1" value="'+(cfg.goal||100)+'"><button class="a-b" id="gs">Save goal</button></div>'+
 '<div class="a-card"><h3>Mod list</h3><p style="color:#9aa3c7;margin:0 0 6px;font-size:13px">One per line: name | tag (tag optional)</p><textarea id="mo">'+esc((cfg.mods||[]).map(function(m){return m.name+(m.tag?" | "+m.tag:"")}).join("\n"))+'</textarea><button class="a-b" id="mos">Save mods</button></div>'+
 '<div class="a-card"><h3>Minecraft server</h3><h4>Name</h4><input type="text" id="sn" value="'+esc(cfg.serverName)+'"><h4>Address (for status)</h4><input type="text" id="sa" placeholder="play.example.com" value="'+esc(cfg.server)+'"><button class="a-b" id="ss">Save server</button></div>';
 $("lbs").onclick=function(){save({chat:parse($("lc").value),bits:parse($("lb2").value),gifts:parse($("lg").value)})};
 $("lks").onclick=function(){save({discord:$("ld").value.trim(),socials:{tiktok:$("lt").value.trim(),twitch:$("lw").value.trim(),instagram:$("li").value.trim()}})};
 $("gs").onclick=function(){save({goal:Math.max(1,+$("gn").value||100)})};
 $("mos").onclick=function(){save({mods:$("mo").value.split("\n").map(function(l){var p=l.split("|");return{name:p[0].trim(),tag:(p[1]||"").trim()}}).filter(function(m){return m.name})})};
 $("ss").onclick=function(){save({serverName:$("sn").value.trim(),server:$("sa").value.trim()})}}

function security(d){
 d.innerHTML='<div class="a-card"><h3>Change admin code</h3><input type="password" id="nc" placeholder="New code (6+ characters)"><button class="a-b" id="ncs">Change code</button></div><div class="a-card"><h3>Session</h3><button class="a-b g" id="so">Sign out</button></div>';
 $("ncs").onclick=function(){var n=$("nc").value;api("/admin/code",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:n})}).then(function(){code=n;msg("Code changed ✓ Use the new one next time.")}).catch(function(e){msg(e.message)})};
 $("so").onclick=function(){code="";login()}}

function chk(){if(location.hash=="#admin")openPanel()}
addEventListener("hashchange",chk);chk();
})();
