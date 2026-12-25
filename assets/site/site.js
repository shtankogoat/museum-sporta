/* menu, section menu, title search, photo viewer. Works from file:// */
(() => {
  const root = document.body.dataset.root || './';
  const data = window.SMS || { p: [], s: [] };
  const here = document.body.dataset.page;
  const url = i => root + (data.p[i][0].startsWith('pages/') ? '' : 'pages/') + data.p[i][0];
  // items of a catalogue page are searchable but not listed in the section menu
  const current = data.p.findIndex(p => 'pages/' + p[0] === here);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  try { const f = JSON.parse(localStorage.getItem('sms-fav')); document.getElementById('favN').textContent = Array.isArray(f) ? f.length : 0; } catch (e) {}
  const kids = {};
  data.p.forEach((p, i) => { if (!p[5]) (kids[p[2]] = kids[p[2]] || []).push(i); });

  let open = null, back = null;
  function close() { if (!open) return; open.remove(); open = null; document.body.style.overflow = ''; back && back.focus({ preventScroll: true }); }
  function overlay(cls, label) {
    close();
    back = document.activeElement;
    const o = el('div', 'ov on ' + cls);
    o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', label);
    document.body.appendChild(o);
    document.body.style.overflow = 'hidden';
    open = o;
    return o;
  }
  function head(o, content) {
    const h = el('div', 'ovh');
    const x = el('button', 'x', '×'); x.setAttribute('aria-label', 'Закрыть'); x.onclick = close;
    h.append(content, x); o.appendChild(h); return x;
  }
  const link = (i, text) => { const a = el('a', i === current ? 'on' : '', text || data.p[i][1]); a.href = url(i); return a; };

  function branch(i, seen) {
    const list = (kids[i] || []).filter(c => !seen.has(c));
    if (!list.length) return null;
    const box = el('div', 'in');
    list.forEach(c => {
      seen.add(c);
      box.appendChild(link(c));
      // deeper levels only along the current path, so the menu stays readable
      let p = current, onPath = false;
      while (p >= 0) { if (p === c) { onPath = true; break; } p = data.p[p][2]; }
      if (onPath) { const sub = branch(c, seen); if (sub) box.appendChild(sub); }
    });
    return box;
  }

  function menu(sec) {
    const meta = data.s.find(s => s[0] === sec) || data.s[0];
    const o = overlay('menu', 'Меню раздела');
    head(o, el('h3', '', meta ? meta[1] : 'Меню'));
    const b = el('div', 'ovb');
    const secs = el('div', 'secs');
    const home = el('a', 'chip', 'Главная'); home.href = root + 'index.html'; secs.appendChild(home);
    data.s.forEach(s => {
      if (s[2] < 0) return;
      const a = el(s[0] === meta[0] ? 'button' : 'a', 'chip' + (s[0] === meta[0] ? ' on' : ''), s[1]);
      if (a.tagName === 'A') { a.href = url(s[2]); if (s[0] !== 'guest') a.onclick = e => { e.preventDefault(); menu(s[0]); }; }
      secs.appendChild(a);
    });
    const hist = el('a', 'chip', 'История'); hist.href = root + 'history/index.html'; secs.appendChild(hist);
    b.appendChild(secs);
    const cols = el('div', 'cols');
    const seen = new Set();
    if (meta[2] >= 0) {
      seen.add(meta[2]);
      const first = el('div', 'grp'); first.appendChild(link(meta[2])); cols.appendChild(first);
      (kids[meta[2]] || []).forEach(c => {
        if (seen.has(c)) return;
        seen.add(c);
        const g = el('div', 'grp'); g.appendChild(link(c));
        const sub = branch(c, seen); if (sub) g.appendChild(sub);
        cols.appendChild(g);
      });
    }
    b.appendChild(cols);
    o.appendChild(b);
    o.querySelector('.x').focus();
  }

  function search() {
    const o = overlay('search', 'Поиск по страницам');
    const input = el('input'); input.type = 'search'; input.placeholder = 'Фамилия, вид спорта, выставка, турнир'; input.setAttribute('aria-label', 'Поиск по названиям страниц');
    head(o, input);
    const b = el('div', 'ovb'), res = el('div', 'cols');
    b.appendChild(res); o.appendChild(b);
    const norm = s => s.toLowerCase().replace(/ё/g, 'е');
    const hay = data.p.map(p => norm(p[4] + ' ' + p[1]));
    input.oninput = () => {
      const words = norm(input.value).split(/\s+/).filter(Boolean);
      res.textContent = '';
      if (!words.length) { res.appendChild(el('p', '', 'Начните вводить название страницы.')); return; }
      const found = [];
      for (let i = 0; i < hay.length && found.length < 200; i++) if (words.every(w => hay[i].includes(w))) found.push(i);
      if (!found.length) res.appendChild(el('p', '', 'Ничего не найдено.'));
      found.forEach(i => {
        const g = el('div', 'grp'); const a = link(i, data.p[i][4]);
        const s = data.s.find(x => x[0] === data.p[i][3]); if (s) a.appendChild(el('small', '', s[1]));
        g.appendChild(a); res.appendChild(g);
      });
    };
    input.oninput();
    input.focus();
  }

  // same viewer as on the main page
  function viewer(list, start) {
    const o = overlay('lb', 'Просмотр фото');
    const count = el('small');
    head(o, count);
    const box = el('div', 'lbb'), stage = el('div', 'lbs'), img = el('img'), foot = el('div', 'lbf'), cap = el('p');
    const prev = el('button', 'ar l', '‹'), next = el('button', 'ar r', '›');
    prev.setAttribute('aria-label', 'Назад'); next.setAttribute('aria-label', 'Вперёд');
    stage.append(img); box.append(stage); if (list.length > 1) box.append(prev, next);
    foot.append(cap); o.append(box, foot);
    let n = start;
    const show = i => {
      n = (i + list.length) % list.length;
      stage.classList.remove('zoom'); img.className = '';
      img.onload = () => img.classList.toggle('can', img.naturalWidth > img.clientWidth + 40 || img.naturalHeight > img.clientHeight + 40);
      img.src = list[n].getAttribute('href');
      const c = list[n].dataset.cap || '';
      img.alt = c || 'Фото';
      cap.textContent = c; foot.hidden = !c;
      count.textContent = `Фото ${n + 1} из ${list.length}`;
    };
    img.onclick = () => { if (img.classList.contains('can') || stage.classList.contains('zoom')) stage.classList.toggle('zoom'); };
    prev.onclick = () => show(n - 1); next.onclick = () => show(n + 1);
    let x = null;
    stage.addEventListener('touchstart', e => x = e.touches.length === 1 ? e.touches[0].clientX : null, { passive: true });
    stage.addEventListener('touchend', e => { if (x === null || stage.classList.contains('zoom')) return; const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 50) show(n + (d < 0 ? 1 : -1)); });
    o.show = d => show(n + d);
    show(start);
    o.querySelector('.x').focus();
  }

  // justified galleries: every row fills its width, no orphan in a half-empty row
  const natural = f => [...f.querySelectorAll('a.ph')].reduce((s, a) => s + (parseFloat(a.style.maxWidth) || 300), 0);
  function rowsOf(g, W, target) {
    const figs = [...g.children], gap = 12;
    const r = figs.map(f => Math.min(Math.max(+f.dataset.r || 1, .7), 2.6));
    const total = r.reduce((a, b) => a + b, 0);
    // narrow screens: never more pictures in a row than can stay readable
    const most = W < 700 ? Math.max(1, Math.floor((W + gap) / (g.querySelector('figcaption') ? 170 : 105))) : figs.length;
    const rows = Math.min(figs.length, Math.max(Math.ceil(figs.length / most), Math.round(total * target / W), 1));
    let i = 0, rest = total;
    for (let k = 0; k < rows; k++) {
      const want = rest / (rows - k), row = [i];
      let sum = r[i++];
      while (i < figs.length - (rows - k - 1) && (k === rows - 1 || sum + r[i] / 2 <= want)) { sum += r[i]; row.push(i++); }
      rest -= sum;
      const free = W - gap * (row.length - 1) - 1;
      // a picture never gets wider than its file; a short row stays short instead of blowing up
      row.forEach(j => {
        const w = Math.floor(free * r[j] / sum), max = (figs.length === 1 ? Math.min(natural(figs[j]), 440) : natural(figs[j])) + 18;
        figs[j].style.flex = (w > max * 1.25 ? '0 1 ' + Math.round(max * 1.25) : '0 0 ' + w) + 'px';
      });
    }
  }
  function justify(scope, target) {
    (scope || document).querySelectorAll('.gal:not(.shot)').forEach(g => {
      const W = g.clientWidth;
      if (!W || !g.children.length) return;
      rowsOf(g, W, target || +g.dataset.target || (W < 480 ? 150 : g.classList.contains('mini') ? 230 : 270));
    });
  }
  // inside a card try several photo widths and row heights and keep the pair whose two sides end closest
  function balance() {
    document.querySelectorAll('.feat').forEach(c => {
      const m = c.querySelector('.fm'), t = c.querySelector('.ft'), g = m.querySelector('.gal');
      if (!c.clientWidth) return;
      c.classList.remove('stack'); t.classList.remove('multi'); m.style.width = ''; delete g.dataset.target;
      if (innerWidth <= 700) return;
      const W = c.clientWidth - 70, n = g.children.length;
      const nat = [...g.children].reduce((s, f) => s + natural(f) + 12, 0);
      const lo = Math.min(170, nat), hi = Math.max(lo, Math.min(W - 300, W * .64, nat));
      const set = (w, target) => { m.style.width = w + 'px'; t.classList.toggle('multi', W - w > 820); justify(m, target); };
      let best = null;
      for (let k = 0; k <= 14; k++) {
        const w = Math.round(lo + (hi - lo) * k / 14);
        for (const target of n > 1 ? [140, 220, 340] : [340]) {
          set(w, target);
          const gh = g.offsetHeight, th = t.offsetHeight;
          const score = Math.abs(gh - th) + Math.max(gh, th) * .08 - w * .3;
          if (!best || score < best.score) best = { score, w, target, gap: Math.abs(gh - th) / Math.max(gh, th) };
        }
      }
      if (best.gap > .4 && n >= 3) { c.classList.add('stack'); t.classList.toggle('multi', W > 820); m.style.width = ''; justify(m, 220); g.dataset.target = 220; return; }
      set(best.w, best.target); g.dataset.target = best.target;
    });
  }
  function layout() { justify(); balance(); }
  layout();
  document.fonts && document.fonts.ready.then(layout);
  document.addEventListener('toggle', e => { if (e.target.open) layout(); }, true);
  // links like sport/#popov open that block
  function openHash() {
    let id = location.hash.slice(1);
    try { id = decodeURIComponent(id); } catch (e) {}
    const t = id && document.getElementById(id);
    if (!t) return;
    if (t.tagName === 'DETAILS') t.open = true;
    t.classList.add('hit');
    layout();
    t.scrollIntoView();
  }
  openHash();
  addEventListener('hashchange', () => { close(); openHash(); });
  let lw = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== lw) { lw = innerWidth; layout(); } });

  document.addEventListener('click', e => {
    const ph = e.target.closest('a.ph, a.ph-link');
    if (ph && !(e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      const scope = ph.closest('.item-body');
      const list = !ph.classList.contains('ph') ? [ph] : scope ? [...scope.querySelectorAll('a.ph')] : [...document.querySelectorAll('main a.ph')].filter(a => !a.closest('.item-body'));
      viewer(list, list.indexOf(ph));
      return;
    }
    const same = e.target.closest('.ov a[href*="#"]');
    if (same) setTimeout(close, 0);
    if (e.target.closest('[data-menu]')) menu(document.body.dataset.sec);
    else if (e.target.closest('#burger')) { document.getElementById('menu').classList.add('on'); document.body.style.overflow = 'hidden'; }
    else if (e.target.closest('#menuX, #menu a')) { document.getElementById('menu').classList.remove('on'); document.body.style.overflow = ''; }
    else if (e.target.closest('[data-search]')) search();
  });
  document.addEventListener('keydown', e => {
    if (!open) {
      const m = document.getElementById('menu');
      if (e.key === 'Escape' && m && m.classList.contains('on')) { m.classList.remove('on'); document.body.style.overflow = ''; }
      return;
    }
    if (e.key === 'Escape') close();
    if (open && open.show && e.key === 'ArrowLeft') open.show(-1);
    if (open && open.show && e.key === 'ArrowRight') open.show(1);
  });
})();
