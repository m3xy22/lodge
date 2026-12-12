/* lodge-addons.js for The Lodge (mexytv)
   Add before </body>:  <script src="lodge-addons.js" defer></script>
   Optional settings (put BEFORE that tag):
   <script>window.LODGE_ADDONS={goal:100, mods:[{name:'Create',tags:['tech'],note:'Contraptions'}]}</script> */
(() => {
const C = Object.assign({
  goal: 100,          // download goal
  downloads: null,    // set a number to override auto-detect from the stats section
  mods: [],           // [{name, tags:[], note}]  (section stays hidden while empty)
  cat: { b: '#8c8c8c', d: '#5a5a5a', l: '#bdbdbd', e: '#a6e22e', n: '#e8a0a8' } // body, stripes, belly, eyes, nose
}, window.LODGE_ADDONS || {});

const $ = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ls = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const style = $('style', '', `
.lx-card{margin:28px 0;padding:18px;border:1px solid var(--line,#444);background:var(--card,transparent);border-radius:14px}
.lx-card h3{margin:0 0 12px;font-size:24px;font-family:'Pixelify Sans',monospace}
.lx-bar{height:14px;border-radius:8px;background:color-mix(in srgb,currentColor 15%,transparent);overflow:hidden}
.lx-bar i{display:block;height:100%;width:0;background:var(--acc,#e8743b);transition:width 1s}
.lx-sub{margin:8px 0 0;opacity:.75;font-size:.9em}
.lx-in{width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid color-mix(in srgb,currentColor 25%,transparent);background:transparent;color:inherit;font:inherit}
.lx-chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.lx-chip{padding:4px 10px;border-radius:99px;border:1px solid color-mix(in srgb,currentColor 25%,transparent);background:none;color:inherit;font:inherit;cursor:pointer}
.lx-chip.on{background:var(--acc,#e8743b);border-color:var(--acc,#e8743b);color:#000}
.lx-mod{padding:10px 0;border-top:1px solid color-mix(in srgb,currentColor 12%,transparent)}
.lx-mod small{display:block;opacity:.7}
.lx-toast{position:fixed;left:50%;bottom:70px;transform:translate(-50%,20px);background:#2b2b2b;color:#fff;border:2px solid #777;padding:10px 14px;border-radius:6px;opacity:0;transition:.4s;z-index:9999;pointer-events:none;font-size:.9em;max-width:90vw}
.lx-toast.on{opacity:1;transform:translate(-50%,0)}
.lx-sky{position:fixed;inset:0;pointer-events:none;z-index:35;transition:background 2s}
.lx-pill{position:fixed;top:64px;left:10px;z-index:30;padding:6px 10px;border-radius:99px;border:1px solid #888;background:rgba(0,0,0,.55);color:#fff;font:inherit;font-size:.8em;cursor:pointer}
.lx-cat{position:fixed;bottom:8px;left:0;z-index:20;image-rendering:pixelated;cursor:pointer}
`);

/* ---------- helpers ---------- */
let tt;
const toast = m => {
  const t = document.querySelector('.lx-toast') || document.body.appendChild($('div', 'lx-toast'));
  t.textContent = m; requestAnimationFrame(() => t.classList.add('on'));
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600);
};
const findText = re => {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) if (re.test(n.nodeValue) && !n.parentElement.closest('[class^=lx-]')) return n.parentElement;
  return null;
};
const place = (el, re, where) => {
  const a = findText(re), host = a && (a.closest('section') || a.parentElement);
  if (host && host.parentNode) host.parentNode.insertBefore(el, where === 'before' ? host : host.nextSibling);
  else (document.querySelector('main') || document.body).appendChild(el);
};

/* ---------- download goal ---------- */
function downloads() {
  if (C.downloads != null) return C.downloads;
  const tot = document.querySelector('.tot');
  if (tot) { const v = parseInt(tot.textContent.replace(/\D/g, ''), 10); if (v) return v; }
  const a = findText(/total downloads/i);
  if (a) {
    const p = a.previousElementSibling || a.parentElement.previousElementSibling;
    const n = parseInt((p && p.textContent || '').replace(/\D/g, ''), 10);
    if (n) return n;
  }
  return 0;
}
function goalCard() {
  const c = $('div', 'lx-card', '<h3>Download goal</h3><div class="lx-bar"><i></i></div><p class="lx-sub"></p>');
  const bar = c.querySelector('i'), sub = c.querySelector('.lx-sub');
  const upd = () => {
    const d = downloads(), g = C.goal;
    bar.style.width = Math.min(100, d / g * 100) + '%';
    sub.textContent = d >= g ? `Goal hit! ${d} downloads. Thank you!` : `${d} / ${g} downloads, ${g - d} to go`;
  };
  upd(); setInterval(upd, 30000);
  return c;
}

/* ---------- mod list ---------- */
function modCard() {
  if (!C.mods.length) return null;
  const c = $('div', 'lx-card', '<h3>Mod list</h3><input class="lx-in" placeholder="Search mods"><div class="lx-chips"></div><div class="lx-list"></div>');
  const inp = c.querySelector('input'), chips = c.querySelector('.lx-chips'), list = c.querySelector('.lx-list');
  const tags = ['All', ...new Set(C.mods.flatMap(m => m.tags || []))]; let tag = 'All';
  const render = () => {
    const q = inp.value.toLowerCase();
    list.innerHTML = C.mods.filter(m => (tag === 'All' || (m.tags || []).includes(tag)) && (m.name + ' ' + (m.note || '')).toLowerCase().includes(q))
      .map(m => `<div class="lx-mod"><b>${esc(m.name)}</b><small>${esc(m.note || '')}</small></div>`).join('') || '<p class="lx-sub">No mods found.</p>';
    chips.innerHTML = tags.map(t => `<button class="lx-chip${t === tag ? ' on' : ''}">${esc(t)}</button>`).join('');
  };
  chips.onclick = e => { if (e.target.classList.contains('lx-chip')) { tag = e.target.textContent; render(); } };
  inp.oninput = render; render();
  return c;
}

/* ---------- day and night cycle ---------- */
const PH = [
  { n: 'Dawn', i: '🌅', c: 'rgba(255,170,90,.10)', s: 0 },
  { n: 'Day', i: '☀️', c: 'rgba(0,0,0,0)', s: 0 },
  { n: 'Dusk', i: '🌇', c: 'rgba(210,90,120,.14)', s: .3 },
  { n: 'Night', i: '🌙', c: 'rgba(10,20,80,.24)', s: 1 }
];
const phaseNow = () => { const h = new Date().getHours(); return h >= 5 && h < 7 ? 0 : h >= 7 && h < 17 ? 1 : h >= 17 && h < 20 ? 2 : 3; };
const sky = $('div', 'lx-sky'), pill = $('button', 'lx-pill'); let manual = null;
for (let i = 0; i < 40; i++) {
  const s = $('i'); s.style.cssText = `position:absolute;left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:2px;height:2px;background:#fff;border-radius:50%`;
  sky.appendChild(s);
}
const setSky = () => {
  const p = PH[manual ?? phaseNow()];
  sky.style.background = p.c; pill.textContent = `${p.i} ${p.n}`;
  sky.querySelectorAll('i').forEach(s => s.style.opacity = p.s * .8);
};
pill.title = 'Tap to preview the time of day';
pill.onclick = () => { manual = ((manual ?? phaseNow()) + 1) % 4; setSky(); };

/* ---------- Easter egg: pop 20 snowflakes (or Konami code) for a blizzard ---------- */
function blizzard() {
  if (document.querySelector('.lx-bliz')) return;
  const c = $('canvas', 'lx-bliz'); c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9998';
  c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
  const g = c.getContext('2d');
  const P = Array.from({ length: 260 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: 1 + Math.random() * 3, v: 4 + Math.random() * 8, w: -2 - Math.random() * 5 }));
  const t0 = performance.now();
  (function f(t) {
    const k = t - t0, a = k < 5500 ? 1 : Math.max(0, 1 - (k - 5500) / 1500);
    g.clearRect(0, 0, c.width, c.height); g.fillStyle = `rgba(220,240,255,${a * .9})`;
    P.forEach(p => { p.x += p.w; p.y += p.v; if (p.y > c.height) p.y = -5; if (p.x < 0) p.x = c.width; g.fillRect(p.x, p.y, p.r, p.r); });
    k < 7000 ? requestAnimationFrame(f) : c.remove();
  })(t0);
  toast('❄ Blizzard!');
}
function egg() {
  const NEED = 20; let n = +ls.get('lx-flakes') || 0;
  const flakeAt = (x, y) => [...document.querySelectorAll('[class*="snow" i],[class*="flake" i]')].some(e => {
    const r = e.getBoundingClientRect();
    return r.width < 80 && r.height < 80 && x > r.left - 14 && x < r.right + 14 && y > r.top - 14 && y < r.bottom + 14;
  });
  addEventListener('click', e => {
    if (!flakeAt(e.clientX, e.clientY)) return;
    ls.set('lx-flakes', ++n);
    n % NEED === 0 ? blizzard() : toast(`❄ Snowflakes popped: ${n % NEED}/${NEED}`);
  });
  const K = 'ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba'; let buf = '';
  addEventListener('keydown', e => { buf = (buf + e.key).slice(-K.length); if (buf === K) blizzard(); });
}

/* ---------- pet cat (grey, Minecraft style) ---------- */
const SPR = [
  '..........b....b', '..........bbbbbb', 'd.........bebbeb', 'd.........bbnnbb', 'dd..bdbdbdbbbb..',
  '.bbbbdbdbdbbbbb.', '..bblllllllbbb..'
];
const LEG = [
  ['..bb..bb..bb..bb', '..bb..bb..bb..bb', '..dd..dd..dd..dd'],
  ['...bb.bb...bb.bb', '...bb.bb...bb.bb', '...dd.dd...dd.dd']
];
function cat() {
  const S = 4, cv = $('canvas', 'lx-cat'), pal = C.cat; cv.width = 16; cv.height = 10;
  cv.style.width = 16 * S + 'px'; cv.style.height = 10 * S + 'px'; document.body.appendChild(cv);
  const g = cv.getContext('2d');
  const draw = f => {
    g.clearRect(0, 0, 16, 10);
    [...SPR, ...LEG[f]].forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== '.') { g.fillStyle = pal[ch]; g.fillRect(x, y, 1, 1); } }));
  };
  cv.onclick = () => toast('mrrp! 🐾');
  let x = 40, dir = 1, f = 0, pause = 0, tick = 0, last = performance.now();
  draw(0); cv.style.transform = `translateX(${x}px)`;
  if (reduce) return;
  (function loop(t) {
    const dt = Math.min(.1, (t - last) / 1000); last = t;
    if (pause > 0) { pause -= dt; draw(0); }
    else {
      x += dir * 38 * dt; tick += dt;
      if (tick > .22) { tick = 0; f ^= 1; draw(f); }
      if (x < 0) { x = 0; dir = 1; }
      if (x > innerWidth - 64) { x = innerWidth - 64; dir = -1; }
      if (Math.random() < .004) pause = 1.5 + Math.random() * 3;
      else if (Math.random() < .003) dir *= -1;
    }
    cv.style.transform = `translateX(${x}px) scaleX(${dir})`;
    requestAnimationFrame(loop);
  })(last);
}

/* ---------- start ---------- */
function init() {
  document.head.appendChild(style); document.body.append(sky, pill);
  setSky(); setInterval(setSky, 60000);
  egg(); cat();
  setTimeout(() => {   // wait a moment so the stats section has rendered
    const g = goalCard(), s = document.getElementById('stats');
    s ? s.after(g) : place(g, /total downloads/i);
    const m = modCard();
    if (m) { const l = document.getElementById('links'); l ? l.before(m) : place(m, /find me/i, 'before'); }
  }, 1200);
}
document.readyState === 'loading' ? addEventListener('DOMContentLoaded', init) : init();
})();
