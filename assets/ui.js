/* Own controls instead of browser defaults, on every page (loaded by footer.js). Native inputs stay in the DOM, so forms and scripts keep working. */
(() => {
  if (window.smsConfirm) return;
  const ROOT = document.currentScript.src.replace(/assets\/ui\.js.*$/, '');
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (tag === 'button') e.type = 'button'; return e; };
  const fire = i => ['input', 'change'].forEach(n => i.dispatchEvent(new Event(n, { bubbles: true })));
  const MONTHS = 'Январь Февраль Март Апрель Май Июнь Июль Август Сентябрь Октябрь Ноябрь Декабрь'.split(' ');
  document.head.append(Object.assign(el('script'), { src: ROOT + 'assets/login.js' }));
  const css = el('style');
  css.textContent = `
:root{--u:#0259e4;--ut:#eef3fd;--ul:#cbd9f3}
html{scrollbar-color:#9db8ee #fff}
::selection{background:#cfe0ff;color:#0b1b3a}
:focus-visible{outline:3px solid #7fa8ff;outline-offset:2px}
.ux{position:relative;display:inline-flex;vertical-align:middle;min-width:0;max-width:100%}
.form label>.ux,.ux.wide{display:flex;width:100%}
.ux-native{position:absolute!important;opacity:0!important;pointer-events:none!important;left:0;bottom:0;width:100%!important;height:1px!important;min-width:0!important;padding:0!important;border:0!important}
.ux-btn{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-width:190px;font:600 15px/1.3 Manrope,system-ui,sans-serif;text-align:left;padding:13px 14px;border:1px solid var(--ul);border-radius:12px;background:#fff;color:#131519;cursor:pointer;transition:.2s}
.ux-btn:hover,.ux.open .ux-btn{border-color:var(--u);color:var(--u)}
.lockbox>div{min-width:0;overflow-wrap:anywhere}
@media(max-width:420px){.ux-btn{min-width:0}.ux-btn span{min-width:0;overflow-wrap:anywhere}}
.ux-btn i{flex:none;width:8px;height:8px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg) translate(-2px,-2px);transition:.2s}
.ux.open .ux-btn i{transform:rotate(225deg) translate(-2px,-2px)}
.ux-pop{position:absolute;z-index:120;background:#fff;border:1px solid var(--ul);border-radius:16px;box-shadow:0 20px 44px rgba(1,42,109,.2);padding:6px;font:600 15px/1.35 Manrope,system-ui,sans-serif;color:#131519;text-align:left;text-transform:none;letter-spacing:0}
.ux-list{max-height:300px;overflow:auto;overscroll-behavior:contain}
.ux-opt{padding:10px 12px;border-radius:10px;cursor:pointer}
.ux-opt:hover,.ux-opt.act{background:var(--ut);color:var(--u)}
.ux-opt[aria-selected=true]{background:var(--u);color:#fff}
.ux-sug{display:flex;justify-content:space-between;gap:16px;text-decoration:none;color:inherit}
.ux-sug small{flex:none;font-weight:500;color:#6a7385;font-size:12.5px}
.ux-cal{width:292px;padding:12px}
.ux-cal header,.ux-cal header:where(*){display:flex;align-items:center;justify-content:space-between;background:none;color:#131519;padding:0;margin:0 0 8px}
.ux-cal .g{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}
.ux-cal .g span{font-size:11px;color:#6a7385;padding:4px 0}
.ux-cal button{font:700 14px Manrope,system-ui,sans-serif;border:0;background:none;color:inherit;border-radius:9px;padding:8px 0;min-width:34px;cursor:pointer}
.ux-cal button:hover{background:var(--ut);color:var(--u)}
.ux-cal button.on{background:var(--u);color:#fff}
.ux-cal button:disabled{opacity:.3;cursor:default;background:none;color:inherit}
input[type=number]{-moz-appearance:textfield;appearance:textfield;text-align:center}
input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
.ux-num{display:flex;gap:6px;width:100%;min-width:140px}
.ux-num input{flex:1;min-width:0}
.ux-sq{flex:none;width:46px;border:0;border-radius:12px;background:var(--ut);color:var(--u);font:800 20px Manrope,system-ui,sans-serif;cursor:pointer;transition:.2s}
.ux-sq:hover{background:var(--u);color:#fff}
.ux-file{flex-wrap:wrap;gap:10px;align-items:center}
.ux-file span{font-weight:500;color:#6a7385;overflow-wrap:anywhere}
.ux-file button{font:700 14px Manrope,system-ui,sans-serif;border:1.5px dashed #8fb0f0;background:#fff;color:var(--u);border-radius:12px;padding:11px 18px;cursor:pointer}
.ux-file button:hover{background:var(--ut);border-style:solid}
input[type=checkbox]{-webkit-appearance:none;appearance:none;flex:none;width:20px!important;height:20px;margin:1px 0 0;padding:0!important;border:2px solid #8fb0f0!important;border-radius:6px!important;background:#fff;cursor:pointer;transition:.15s}
input[type=checkbox]:hover{border-color:var(--u)!important}
input[type=checkbox]:checked{border-color:var(--u)!important;background:var(--u) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.5l3.2 3L13 4.5' fill='none' stroke='%23fff' stroke-width='2.4'/%3E%3C/svg%3E") center/14px no-repeat}
input[type=search]::-webkit-search-cancel-button{-webkit-appearance:none;width:16px;height:16px;cursor:pointer;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 3l10 10M13 3L3 13' stroke='%230259e4' stroke-width='2.4'/%3E%3C/svg%3E")}
input:-webkit-autofill{-webkit-box-shadow:0 0 0 60px #fff inset}
.ux-bad,.ux-bad+.ux-btn,input.ux-bad{border-color:#d52b1e!important}
.ux-err{display:block;color:#d52b1e;font:700 12.5px/1.35 Manrope,system-ui,sans-serif;margin-top:4px}
.ux-pass{display:flex;gap:6px;width:100%}
.ux-pass input{flex:1;min-width:0}
.ux-pass button{width:auto;padding:0 14px;font-size:13px}
summary{cursor:pointer;list-style:none}
summary::-webkit-details-marker{display:none}
summary::before{content:"+";display:inline-block;width:1.2em;color:var(--u);font-weight:800}
details[open]>summary::before{content:"−"}
summary:hover{color:var(--u)}
.ux-tip{position:absolute;z-index:130;background:#0b1b3a;color:#fff;font:600 13px/1.35 Manrope,system-ui,sans-serif;padding:7px 11px;border-radius:9px;max-width:260px;pointer-events:none}
.ux-veil{position:fixed;inset:0;z-index:200;background:rgba(6,22,56,.55);display:flex;align-items:center;justify-content:center;padding:18px}
.ux-dlg{background:#fff;color:#131519;border-radius:22px;padding:28px;max-width:420px;width:100%;font:600 17px/1.45 Manrope,system-ui,sans-serif}
.ux-dlg div{display:flex;gap:10px;margin-top:22px;justify-content:flex-end}
.ux-dlg button{font:800 14px Manrope,system-ui,sans-serif;border:0;border-radius:12px;padding:12px 22px;cursor:pointer;background:var(--ut);color:#131519}
.ux-dlg button:hover{background:#e2ebfc;color:var(--u)}
.ux-dlg button.ok{background:var(--u);color:#fff}
.ux-dlg button.ok:hover{background:#0248b9}`;
  document.head.appendChild(css);

  /* one popup at a time, placed under its button */
  let pop = null;
  const close = () => { if (!pop) return; pop.node.remove(); pop.box.classList.remove('open'); pop = null; };
  function open(box, node) {
    close(); document.body.appendChild(node); box.classList.add('open'); pop = { box, node };
    const r = box.getBoundingClientRect(); node.classList.add('ux-pop');
    node.style.minWidth = r.width + 'px';
    const h = node.offsetHeight, up = r.bottom + h + 8 > innerHeight && r.top > h + 8;
    node.style.top = scrollY + (up ? r.top - h - 6 : r.bottom + 6) + 'px';
    node.style.left = Math.max(8, Math.min(scrollX + r.left, scrollX + document.documentElement.clientWidth - node.offsetWidth - 8)) + 'px';
  }
  addEventListener('pointerdown', e => { if (pop && !pop.node.contains(e.target) && !pop.box.contains(e.target)) close(); }, true);
  addEventListener('resize', close);
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  const proxy = (input, cls) => { const box = el('span', 'ux ' + cls); input.before(box); box.append(input); input.classList.add('ux-native'); input.tabIndex = -1; return box; };
  const button = box => { const b = el('button', 'ux-btn'); b.append(el('span'), el('i')); box.append(b); return b; };
  /* keep the visible button in step when a script sets the value */
  const watch = (input, prop, paint) => {
    const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), prop);
    Object.defineProperty(input, prop, { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, v); paint(); } });
    input.addEventListener('change', paint);
    input.form?.addEventListener('reset', () => setTimeout(paint));
  };

  function select(s) {
    const box = proxy(s, 'ux-select'), b = button(box);
    const paint = () => { b.firstChild.textContent = s.options[s.selectedIndex]?.text || 'Нет вариантов'; };
    b.setAttribute('aria-haspopup', 'listbox');
    if (s.getAttribute('aria-label')) b.setAttribute('aria-label', s.getAttribute('aria-label'));
    let act = 0;
    const mark = () => [...pop.node.firstChild.children].forEach((o, i) => { o.classList.toggle('act', i === act); if (i === act) o.scrollIntoView({ block: 'nearest' }); });
    const choose = i => { close(); if (i !== s.selectedIndex && s.options[i]) { s.selectedIndex = i; fire(s); } b.focus({ preventScroll: true }); };
    const show = () => {
      const node = el('div'), list = el('div', 'ux-list'); list.setAttribute('role', 'listbox'); node.append(list);
      [...s.options].forEach((o, i) => { const it = el('div', 'ux-opt', o.text); it.setAttribute('role', 'option'); it.setAttribute('aria-selected', i === s.selectedIndex); it.onclick = () => choose(i); list.append(it); });
      if (!s.options.length) list.append(el('div', 'ux-opt', 'Нет вариантов'));
      open(box, node); act = s.selectedIndex; list.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' });
    };
    b.onclick = () => box.classList.contains('open') ? close() : show();
    b.onkeydown = e => {
      const isOpen = box.classList.contains('open');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!isOpen) return show(); act = Math.max(0, Math.min(s.options.length - 1, act + (e.key === 'ArrowDown' ? 1 : -1))); mark(); }
      else if (isOpen && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(act); }
      else if (e.key === 'Tab') close();
    };
    watch(s, 'value', paint); watch(s, 'selectedIndex', paint);
    new MutationObserver(paint).observe(s, { childList: true, subtree: true });
    paint();
  }

  function date(i) {
    const box = proxy(i, 'ux-date'), b = button(box);
    const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const paint = () => { b.firstChild.textContent = i.value ? i.value.split('-').reverse().join('.') : 'Выберите дату'; };
    b.onclick = () => {
      if (box.classList.contains('open')) return close();
      let view = i.value ? new Date(i.value + 'T00:00') : new Date();
      const node = el('div', 'ux-cal');
      const draw = () => {
        const y = view.getFullYear(), m = view.getMonth(), head = el('header'), g = el('div', 'g');
        const nav = (t, label, step) => { const n = el('button', '', t); n.setAttribute('aria-label', label); n.onclick = () => { view = new Date(y, m + step, 1); draw(); }; return n; };
        head.append(nav('‹', 'Предыдущий месяц', -1), el('b', '', `${MONTHS[m]} ${y}`), nav('›', 'Следующий месяц', 1));
        'Пн Вт Ср Чт Пт Сб Вс'.split(' ').forEach(d => g.append(el('span', '', d)));
        for (let k = (new Date(y, m, 1).getDay() + 6) % 7; k > 0; k--) g.append(el('span'));
        for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
          const v = iso(new Date(y, m, d)), c = el('button', v === i.value ? 'on' : '', d);
          c.disabled = (i.min && v < i.min) || (i.max && v > i.max);
          c.onclick = () => { i.value = v; close(); fire(i); };
          g.append(c);
        }
        node.replaceChildren(head, g);
      };
      draw(); open(box, node);
    };
    watch(i, 'value', paint); paint();
  }

  function number(i) {
    const box = el('span', 'ux-num'); i.before(box);
    const step = (t, label, k) => { const b = el('button', 'ux-sq', t); b.setAttribute('aria-label', label); b.onclick = () => { try { if (!i.value) i.value = i.min || 0; else k > 0 ? i.stepUp() : i.stepDown(); } catch {} fire(i); }; return b; };
    box.append(step('−', 'Меньше', -1), i, step('+', 'Больше', 1));
  }

  function file(i) {
    const box = proxy(i, 'ux-file'), b = el('button', '', i.multiple ? 'Выбрать файлы' : 'Выбрать файл'), t = el('span');
    const paint = () => { t.textContent = [...i.files].map(f => f.name).join(', ') || 'Файл не выбран'; };
    b.onclick = () => i.click(); box.append(b, t);
    i.addEventListener('change', paint); i.form?.addEventListener('reset', () => setTimeout(paint)); paint();
  }

  function password(i) {
    const box = el('span', 'ux-pass'), b = el('button', 'ux-sq', 'Показать'); i.before(box); box.append(i, b);
    b.onclick = () => { const hide = i.type === 'password'; i.type = hide ? 'text' : 'password'; b.textContent = hide ? 'Скрыть' : 'Показать'; };
  }

  /* search suggestions from the catalog; the data is loaded on first focus */
  let catalog;
  const load = () => catalog ||= window.CATALOG ? Promise.resolve() : new Promise(done => document.head.append(Object.assign(el('script'), { src: ROOT + 'catalog/data.js', onload: done, onerror: done })));
  const norm = t => t.toLowerCase().replace(/ё/g, 'е').trim();
  const POPULAR = ['Хоккей', 'Футбол', 'Фигурное катание', 'Москва-1980', 'ЦСКА', 'Олимпийская'];
  function suggest(i) {
    let act = -1;
    i.autocomplete = 'off';
    const find = q => ROOT + 'catalog/index.html?q=' + encodeURIComponent(q);
    const show = async () => {
      await load();
      if (document.activeElement !== i) return;
      const q = norm(i.value), node = el('div'), list = el('div', 'ux-list'); node.append(list); act = -1;
      const add = (text, hint, url) => { const a = el('a', 'ux-opt ux-sug'); a.href = url; a.append(el('span', '', text), el('small', '', hint)); list.append(a); };
      if (!q) POPULAR.forEach(t => add(t, 'Часто ищут', find(t)));
      else {
        const all = (window.CATALOG?.items || []).filter(r => norm(r.n).includes(q));
        all.sort((a, b) => norm(b.n).startsWith(q) - norm(a.n).startsWith(q)).slice(0, 7).forEach(r => add(r.n, r.t, ROOT + r.u));
        add(`Искать «${i.value.trim()}»`, all.length ? 'весь каталог' : 'совпадений в названиях нет', find(i.value.trim()));
      }
      open(i, node);
    };
    i.addEventListener('focus', show); i.addEventListener('input', show); i.addEventListener('click', () => { if (!pop) show(); });
    i.addEventListener('keydown', e => {
      if (e.key === 'Tab') return close();
      const items = pop?.box === i ? [...pop.node.firstChild.children] : [];
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); act = (act + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items.forEach((o, k) => o.classList.toggle('act', k === act)); items[act]?.scrollIntoView({ block: 'nearest' }); }
      else if (e.key === 'Enter' && act > -1 && items[act]) { e.preventDefault(); items[act].click(); }
    });
  }

  /* like tutu: section pages carry a search in the blue block; the header shows "Войти" to guests */
  const head = document.querySelector('main>section.phead:not(.slim) .wrap');
  if (head && !head.querySelector('input[type=search],input[name=q]') && !document.querySelector('main input[name=q]')) {
    const f = Object.assign(el('form', 'ph-search'), { action: ROOT + 'catalog/index.html' });
    f.append(Object.assign(el('input'), { name: 'q', placeholder: 'Фамилия, вид спорта, турнир, награда' }), Object.assign(el('button', '', 'Найти'), { type: 'submit' }));
    f.firstChild.setAttribute('aria-label', 'Что найти'); head.append(f);
  }
  let signed = null; try { signed = JSON.parse(localStorage.getItem('sms-user')); } catch {}
  if (!signed) document.querySelector('header .me')?.classList.add('guest');

  /* the menu panel: the burger toggles it, a click outside closes it */
  document.addEventListener('click', e => {
    const menu = document.querySelector('#menu.on'); if (!menu || menu.contains(e.target)) return;
    if (e.target.closest('#burger')) e.stopPropagation();
    menu.classList.remove('on'); document.body.style.overflow = ''; document.querySelector('#burger')?.setAttribute('aria-expanded', false);
  }, true);

  const KIND = [['input[name=q]', suggest], ['select:not([multiple])', select], ['input[type=date]', date], ['input[type=number]', number], ['input[type=file]', file], ['input[type=password]', password]];
  const upgrade = () => KIND.forEach(([q, make]) => document.querySelectorAll(q).forEach(i => {
    if (i.dataset.ux || i.hidden) return; i.dataset.ux = 1; make(i);
  }));
  upgrade();
  let queued = false;
  new MutationObserver(() => { if (queued) return; queued = true; queueMicrotask(() => { queued = false; upgrade(); if (pop && !pop.box.isConnected) close(); }); })
    .observe(document.body, { childList: true, subtree: true });

  /* own validation messages instead of browser bubbles */
  const message = i => {
    const v = i.validity;
    if (i.validationMessage && v.customError) return i.validationMessage;
    if (v.valueMissing) return i.type === 'checkbox' ? 'Отметьте, чтобы продолжить' : i.tagName === 'SELECT' || i.type === 'date' || i.type === 'file' ? 'Выберите значение' : 'Заполните это поле';
    if (v.typeMismatch) return i.type === 'email' ? 'Введите почту в виде name@example.ru' : 'Проверьте формат';
    if (v.tooShort) return `Не меньше ${i.minLength} символов`;
    if (v.rangeUnderflow) return `Не меньше ${i.min}`;
    if (v.rangeOverflow) return `Не больше ${i.max}`;
    return 'Проверьте значение';
  };
  const host = i => i.closest('label') || i.closest('.ux') || i.parentElement;
  const clear = i => { i.classList.remove('ux-bad'); i.closest('.ux')?.querySelector('.ux-btn')?.classList.remove('ux-bad'); host(i).querySelector(':scope>.ux-err, :scope>* .ux-err')?.remove(); if (i.nextElementSibling?.className === 'ux-err') i.nextElementSibling.remove(); };
  document.addEventListener('invalid', e => {
    e.preventDefault();
    const i = e.target; clear(i);
    i.classList.add('ux-bad'); i.closest('.ux')?.querySelector('.ux-btn')?.classList.add('ux-bad');
    const note = el('span', 'ux-err', message(i)); note.setAttribute('role', 'alert'); host(i).append(note);
    if (i.form?.querySelector(':invalid') === i) (i.closest('.ux')?.querySelector('button') || i).focus();
  }, true);
  ['input', 'change'].forEach(n => document.addEventListener(n, e => { if (e.target.classList?.contains('ux-bad') && !e.target.validity.customError) clear(e.target); }));

  /* what the browser lets through: spaces only, a phone without digits; and a second submit of a double click */
  const strict = i => {
    if (!i.matches?.('input:not([type]),input[type=text],input[type=tel],input[type=email],textarea')) return;
    const text = i.value && !i.value.trim() && i.required ? 'Заполните это поле' : i.type === 'tel' && i.value && !/^\+?[\d\s()-]+$/.test(i.value.trim()) || i.type === 'tel' && i.value && i.value.replace(/\D/g, '').length < 10 ? 'Введите номер телефона, не меньше 10 цифр' : '';
    if (text) { i.setCustomValidity(text); i.dataset.strict = 1; } else if (i.dataset.strict) { i.setCustomValidity(''); delete i.dataset.strict; }
  };
  ['input', 'change'].forEach(n => document.addEventListener(n, e => strict(e.target), true));
  const sent = new WeakMap();
  addEventListener('submit', e => {
    if (Date.now() - (sent.get(e.target) || 0) < 600) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    sent.set(e.target, Date.now());
  }, true);

  /* own tooltips */
  let tip;
  const untip = () => { tip?.remove(); tip = null; };
  document.addEventListener('mouseover', e => {
    const t = e.target.closest?.('[title],[data-tip]'); untip(); if (!t) return;
    if (t.title) { t.dataset.tip = t.title; if (!t.hasAttribute('aria-label') && !t.textContent.trim()) t.setAttribute('aria-label', t.title); t.removeAttribute('title'); }
    if (!t.dataset.tip) return;
    tip = el('div', 'ux-tip', t.dataset.tip); document.body.appendChild(tip);
    const r = t.getBoundingClientRect();
    tip.style.top = scrollY + (r.top > tip.offsetHeight + 10 ? r.top - tip.offsetHeight - 8 : r.bottom + 8) + 'px';
    tip.style.left = Math.max(8, Math.min(r.left + r.width / 2 - tip.offsetWidth / 2, document.documentElement.clientWidth - tip.offsetWidth - 8)) + scrollX + 'px';
  });
  addEventListener('scroll', untip, { passive: true });

  window.smsConfirm = (text, yes = 'Удалить') => new Promise(done => {
    const veil = el('div', 'ux-veil'), dlg = el('div', 'ux-dlg'), row = el('div'), no = el('button', '', 'Отмена'), ok = el('button', 'ok', yes), back = document.activeElement;
    dlg.setAttribute('role', 'alertdialog'); dlg.setAttribute('aria-label', text);
    row.append(no, ok); dlg.append(el('p', '', text), row); veil.append(dlg); document.body.appendChild(veil);
    const end = v => { veil.remove(); removeEventListener('keydown', key, true); back?.focus?.(); done(v); };
    const key = e => { if (e.key === 'Escape') end(false); if (e.key === 'Tab') { e.preventDefault(); (document.activeElement === no ? ok : no).focus(); } };
    addEventListener('keydown', key, true);
    no.onclick = () => end(false); ok.onclick = () => end(true); veil.onclick = e => { if (e.target === veil) end(false); };
    no.focus();
  });
})();
