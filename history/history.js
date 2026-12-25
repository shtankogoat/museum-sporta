(() => {
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
document.documentElement.classList.add('js');
const clamp = v => Math.max(0, Math.min(1, v));

/* justified rows: every row fills the width exactly, never taller than the source.
   [data-fit] mosaics also fill the exact height of the text beside them, so columns end on one line. */
const GAP = 6;
const ratios = items => items.map(f => Math.max(f.classList.contains('cut') ? .8 : .66, Math.min(2.4, +f.dataset.ar)));
const rowH = (ar, W, i, j) => (W - GAP * (j - i - 1)) / ar.slice(i, j).reduce((a, b) => a + b, 0);
const limitOf = (items, i, j) => Math.min(...items.slice(i, j).map(f => +f.dataset.nh));

function textHeight(row) {
  const cols = [...row.children].filter(c => !c.classList.contains('just') && !c.classList.contains('map'));
  row.classList.add('measuring');
  const h = Math.max(0, ...cols.map(c => c.offsetHeight));
  const map = $('.map img', row);
  row.classList.remove('measuring');
  return Math.max(h, map ? Math.min(+map.closest('figure').dataset.nh, map.closest('figure').offsetWidth / +map.closest('figure').dataset.ar) : 0);
}

/* all ways to cut the list into rows; pick the one that needs the least cropping to reach height H */
function fitRows(items, ar, W, H) {
  const n = items.length;
  let best = null;
  for (let m = 0; m < 1 << (n - 1); m++) {
    const rows = [];
    for (let i = 0, j = 1; j <= n; j++) if (j === n || m & (1 << (j - 1))) { rows.push([i, j, rowH(ar, W, i, j)]); i = j; }
    const free = H - GAP * (rows.length - 1), s = free / rows.reduce((a, r) => a + r[2], 0);
    let cost = 6 * Math.log(s) ** 2;
    for (const [i, j, h] of rows) {
      const big = h * Math.max(1, s) / limitOf(items, i, j);
      if (big > 1) cost += 30 * Math.log(big);
      if (h * s < 120) cost += 3 * Math.log(120 / (h * s));
      cost += .08 * Math.log(h * s / (free / rows.length)) ** 2;
    }
    if (!best || cost < best.cost) best = { cost, rows: rows.map(([i, j, h]) => [i, j, h, h * s]) };
  }
  return best;
}

/* if matching the text exactly would crop heavily, let the row grow a little (the text spreads with it) */
function fitBox(items, ar, W, H) {
  let best = null;
  for (let h = H; h <= H * 1.35; h += 10) {
    const r = fitRows(items, ar, W, h), cost = r.cost + 1.5 * ((h - H) / H) ** 2;
    if (!best || cost < best.cost) best = { cost, rows: r.rows };
  }
  return best.rows;
}

function flowRows(items, ar, W, H) {
  const n = items.length, cost = Array(n + 1).fill(Infinity), prev = [];
  cost[0] = 0;
  for (let j = 1; j <= n; j++) for (let i = 0; i < j; i++) {
    const h = rowH(ar, W, i, j), limit = limitOf(items, i, j);
    /* rows taller than their smallest source are penalised: no upscaling */
    const c = cost[i] + Math.pow(Math.log(h / H), 2) + (h > limit ? 20 * Math.log(h / limit) : 0);
    if (c < cost[j]) { cost[j] = c; prev[j] = i; }
  }
  const rows = [];
  for (let j = n; j > 0; j = prev[j]) { const h = rowH(ar, W, prev[j], j); rows.unshift([prev[j], j, h, h]); }
  return rows;
}

function justify(box) {
  const items = [...box.children];
  const fit = 'fit' in box.dataset && innerWidth > 1100;
  const H = fit ? Math.max(textHeight(box.parentElement), +box.dataset.min || 300) : +(innerWidth < 600 ? box.dataset.mh : box.dataset.h);
  const W = parseFloat(getComputedStyle(box).width) - 1; if (!(W > 0)) return;
  const ar = ratios(items);
  for (const [i, j, h, tall] of (fit ? fitBox : flowRows)(items, ar, W, H)) {
    for (let k = i; k < j; k++) {
      items[k].style.height = tall + 'px';
      items[k].style.width = Math.floor(h * ar[k] * 100) / 100 - .02 + 'px';
      /* a source smaller than its cell stays at its own size, centred */
      const im = $('img', items[k]);
      items[k].classList.toggle('small', Math.max(h * ar[k] / +im.getAttribute('width'), tall / +im.getAttribute('height')) > 1.02);
    }
  }
}
const justAll = () => $$('.just').forEach(justify);
justAll();

/* year counter while reading the story */
const story = $('#story'), chapters = $$('.ch'), yc = $('.yc');
function frame() {
  const vh = innerHeight, r = story.getBoundingClientRect();
  let cur = null;
  chapters.forEach(c => { if (c.getBoundingClientRect().top < vh * .6) cur = c; });
  yc.classList.toggle('on', !!cur && r.bottom > vh * .7);
  if (cur) { $('b', yc).textContent = cur.dataset.year; $('u', yc).style.width = clamp((vh * .6 - r.top) / r.height) * 100 + '%'; }
}
let tick = false;
const req = () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; frame(); }); } };
addEventListener('scroll', req, { passive: true });
let lastW = innerWidth;
addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; justAll(); } req(); });
addEventListener('load', () => { justAll(); frame(); });
document.fonts.ready.then(() => { justAll(); frame(); });
frame();

/* strips */
$$('.stripbox').forEach(b => {
  const s = $('.strip', b);
  $('.ar.l', b).onclick = () => s.scrollBy({ left: -s.clientWidth * .8 });
  $('.ar.r', b).onclick = () => s.scrollBy({ left: s.clientWidth * .8 });
});

/* tabs */
$$('.tab').forEach(t => t.onclick = () => {
  $$('.tab').forEach(x => { x.classList.toggle('on', x === t); x.setAttribute('aria-pressed', x === t); });
  $$('.pane').forEach(x => x.classList.toggle('on', x.id === t.dataset.t));
  justify($('#' + t.dataset.t + ' .just'));
});

/* burger menu, same as the main page */
const menu = $('#menu');
/* the open menu or viewer is the only thing the keyboard can reach */
function lock() {
  const top = !$('.lb').hidden ? $('.lb') : menu.classList.contains('on') ? menu : null;
  document.body.classList.toggle('lock', !!top);
  [...document.body.children].forEach(el => { el.inert = !!top && el !== top; });
}
function toggleMenu(on) {
  menu.classList.toggle('on', on);
  $('#burger').setAttribute('aria-expanded', on);
  lock();
  (on ? $('#menuX') : $('#burger')).focus({ preventScroll: true });
}
$$('#nav > *').forEach(a => menu.appendChild(a.cloneNode(true)));
$('#burger').onclick = () => toggleMenu(true);
menu.onclick = e => { if (e.target.closest('a,#menuX')) toggleMenu(false); };

/* «Моя витрина»: how many stars are saved on the main page */
const paintFav = () => { let n = 0; try { const f = JSON.parse(localStorage.getItem('sms-fav')); if (Array.isArray(f)) n = f.length; } catch (e) {} $('#favN').textContent = n; $('#favBtn').setAttribute('aria-label', 'Моя витрина, сохранено: ' + n); };
paintFav(); addEventListener('pageshow', paintFav); addEventListener('storage', paintFav);
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('on')) toggleMenu(false); });

/* full-screen viewer */
const lb = $('.lb'), stage = $('.stage', lb), pic = $('img', stage), zBtn = $('.z', lb);
let list = [], idx = 0, opener = null;
function setZoom(on, fx = .5, fy = 0) {
  lb.classList.toggle('zoom', on);
  zBtn.textContent = on ? 'Уменьшить' : 'Увеличить';
  pic.style.width = '';
  if (on) {
    /* never stretch past the source size; a tall banner fills up to the screen width */
    pic.style.width = Math.min(pic.naturalWidth, Math.max(stage.clientWidth, 900)) + 'px';
    stage.scrollLeft = pic.offsetWidth * fx - stage.clientWidth / 2;
    stage.scrollTop = pic.offsetHeight * fy - (fy ? stage.clientHeight / 2 : 0);
  }
}
function show(i) {
  idx = (i + list.length) % list.length;
  const el = list[idx];
  setZoom(false);
  lb.classList.toggle('can', !!el.dataset.zoom);
  zBtn.hidden = !el.dataset.zoom;
  pic.src = el.dataset.full; pic.alt = el.dataset.cap || '';
  $('.cap', lb).textContent = el.dataset.cap || '';
  $('.cnt', lb).textContent = list.length > 1 ? `${idx + 1} / ${list.length}` : '';
  $('.p', lb).hidden = $('.n', lb).hidden = list.length < 2;
}
function open(el) {
  list = $$(`[data-g="${el.dataset.g}"]`);
  opener = el; lb.hidden = false; lock();
  show(list.indexOf(el)); $('.x', lb).focus();
}
function close() { lb.hidden = true; lock(); pic.removeAttribute('src'); opener && opener.focus({ preventScroll: true }); }
document.addEventListener('click', e => { const el = e.target.closest('[data-g]'); if (el) open(el); });
$('.x', lb).onclick = close;
$('.p', lb).onclick = () => show(idx - 1);
$('.n', lb).onclick = () => show(idx + 1);
zBtn.onclick = () => setZoom(!lb.classList.contains('zoom'));
stage.onclick = e => {
  if (e.target !== pic) return close();
  if (!lb.classList.contains('can')) return;
  const r = pic.getBoundingClientRect();
  setZoom(!lb.classList.contains('zoom'), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
};
addEventListener('keydown', e => {
  if (lb.hidden) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('figure[data-g]')) { e.preventDefault(); open(e.target); } return; }
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') show(idx - 1);
  if (e.key === 'ArrowRight') show(idx + 1);
});
let tx = null;
stage.addEventListener('touchstart', e => { tx = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
stage.addEventListener('touchend', e => {
  if (tx === null || lb.classList.contains('zoom')) return;
  const d = e.changedTouches[0].clientX - tx;
  if (Math.abs(d) > 50 && list.length > 1) show(idx + (d < 0 ? 1 : -1));
}, { passive: true });
})();
