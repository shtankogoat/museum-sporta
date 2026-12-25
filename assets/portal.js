/* Demo logic shared by the portal pages. Everything is kept in localStorage: there is no server. */
window.SMSP = (() => {
  const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem('sms-' + k)); return v ?? d; } catch { return d; } };
  const set = (k, v) => { try { localStorage.setItem('sms-' + k, JSON.stringify(v)); } catch {} };
  const root = document.body.dataset.root || '';
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  function toast(text) {
    document.querySelector('.toast')?.remove();
    const t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = text;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3500);
  }
  /* request: {id, title, date, status, data}; shown in the account page */
  function request(title, data) {
    const list = get('requests', []);
    const r = { id: 'СМС-' + String(Date.now()).slice(-6), title, date: new Date().toLocaleDateString('ru-RU'), status: 'Принята', data };
    set('requests', [r, ...list]);
    return r;
  }
  /* cart: [{id, title, price, qty}] */
  const cart = {
    all: () => get('cart', []),
    add(item) { const c = cart.all(), f = c.find(x => x.id === item.id); f ? f.qty++ : c.push({ ...item, qty: 1 }); set('cart', c); toast('Добавлено в корзину'); dispatchEvent(new Event('sms-cart')); },
    set(c) { set('cart', c.filter(x => x.qty > 0)); dispatchEvent(new Event('sms-cart')); }
  };
  const subscribed = () => !!get('sub', null);

  document.addEventListener('DOMContentLoaded', () => {
    const $ = s => document.querySelector(s);
    const menu = $('#menu');
    const open = on => { menu.classList.toggle('on', on); $('#burger').setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : ''; };
    $('#burger').onclick = () => open(true);
    menu.onclick = e => { if (e.target.closest('a,#menuX')) open(false); };
    addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
    const fav = $('#favN'); if (fav) fav.textContent = get('fav', []).length;

    /* <form data-request="Бриф: выставка"> saves the request and shows its number */
    document.querySelectorAll('form[data-request]').forEach(f => f.addEventListener('submit', e => {
      e.preventDefault();
      const data = {};
      new FormData(f).forEach((v, k) => data[k] = v instanceof File ? v.name : v);
      const r = request(f.dataset.request, data);
      const done = document.createElement('div');
      done.className = 'lockbox';
      done.innerHTML = `<div><b>Заявка ${r.id} принята.</b><br>Это демонстрация: данные сохранены только в вашем браузере.</div><a class="btn sm" href="${root}account/index.html">Статус заявки</a>`;
      f.replaceWith(done);
    }));

    /* <div data-lock="что откроется">…</div>: visible to subscribers only */
    if (!subscribed()) document.querySelectorAll('[data-lock]').forEach(el => {
      el.innerHTML = `<div class="lockbox"><div><b>Чтобы узнать больше — подпишитесь.</b><br>${esc(el.dataset.lock)}</div><a class="btn sm" href="${root}subscribe/index.html">Подписаться</a></div>`;
    });
  });
  return { get, set, toast, request, cart, subscribed, root, esc };
})();
