/* The blue footer, one for every page: load this script after the page's <footer>. */
(() => {
  const root = document.currentScript.src.replace(/assets\/footer\.js.*$/, '');
  const foot = document.querySelector('footer') || document.body.appendChild(document.createElement('footer'));
  const link = ([text, to]) => `<a href="${to.startsWith('#') ? to : root + to}">${text}</a>`;
  const column = (title, list) => `<div><h4>${title}</h4>${list.map(link).join('')}</div>`;

  const style = document.createElement('style');
  style.textContent = `
footer.bf{display:block;margin:30px 0 0;padding:48px 0 28px;background:#0259e4;color:#fff;border:0;border-radius:32px 32px 0 0;text-align:left;font:500 15px/1.6 Manrope,system-ui,sans-serif}
.bf .in{box-sizing:border-box;max-width:1240px;margin:0 auto;padding:0 clamp(14px,2vw,22px)}
.bf .brand{display:inline-flex;align-items:center;gap:18px;font-size:30px;font-weight:800;line-height:1.15;color:#fff;text-decoration:none}
.bf .brand img{width:76px;height:76px;flex:none;border-radius:18px;box-shadow:0 0 0 2px #fff}
.bf .brand:hover{opacity:.82}
.bf .cols{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:32px;align-items:start;margin-top:36px}
.bf h4{margin:0 0 10px;font:800 17px/1.3 Manrope,system-ui,sans-serif;color:#fff}
.bf p{margin:0 0 8px;color:#d6e4ff}
.bf .cols a{display:table;color:#d6e4ff;text-decoration:none;padding:3px 0;border-bottom:2px solid transparent;cursor:pointer;transition:color .2s,border-color .2s}
.bf .cols a:hover{color:#fff;border-color:#fff}
.bf .cols a.big{color:#fff;font-size:22px;font-weight:800}
.bf .low{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px 32px;margin-top:40px;font-size:13px;color:#d6e4ff}
.bf .low span{max-width:780px}
.bf .low a{color:#0259e4;background:#fff;border-radius:12px;padding:8px 16px;font-weight:800;text-decoration:none;cursor:pointer}
.bf .low a:hover{background:#e2ebfc}
@media(max-width:900px){.bf .cols{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.bf .cols{grid-template-columns:minmax(0,1fr)}footer.bf{padding-top:36px}.bf .brand{font-size:22px;gap:14px}.bf .brand img{width:60px;height:60px}}`;
  document.head.appendChild(style);

  foot.className = 'bf';
  foot.removeAttribute('style');
  foot.innerHTML = `<div class="in">
<div class="cols">
  ${column('Музей', [['О СМС', 'about/index.html'], ['Каталог', 'catalog/index.html'], ['Выставки', 'exhibitions/index.html'],
    ['Услуги', 'services/index.html'], ['Новости и афиша', 'news/index.html'], ['Посетить', 'visit/index.html']])}
  ${column('Участие', [['Поддержать музей', 'support/index.html'], ['Партнёрам и меценатам', 'support/partners.html'],
    ['Союз музеев спорта', 'union/index.html'], ['Подписка', 'subscribe/index.html'], ['Магазин', 'shop/index.html'], ['Личный кабинет', 'account/index.html']])}
  <div>
    <h4>Связаться</h4>
    <a class="big" href="tel:+79167985825">+7 (916) 798-58-25</a>
    <a href="tel:+74959425001">+7 (495) 942-50-01</a>
    <a href="mailto:info@smsport.ru">info@smsport.ru</a>
    <a href="mailto:muzey@dialcon.ru">muzey@dialcon.ru</a>
  </div>
  <div><h4>Учредитель</h4><p>Объединение «Диалог-Конверсия»</p>${link(['История учредителя', 'history/index.html'])}</div>
</div>
<div class="low"><span>© Современный музей спорта. Материал является объектом авторских прав и охраняется законодательством об интеллектуальной собственности. Воспроизведение, распространение и иное использование допускается только с письменного согласия правообладателя и со ссылкой на источник: smsport.ru</span><a href="#" data-top>Наверх ↑</a></div></div>`;

  /* guest button at once, so the header does not jump when ui.js arrives */
  let signed = null; try { signed = JSON.parse(localStorage.getItem('sms-user')); } catch {}
  if (!signed) document.querySelector('header .me')?.classList.add('guest');

  /* full menu extras and section-page badges: here so that every page gets the same */
  const menu = document.getElementById('menu');
  if (menu) menu.insertAdjacentHTML('beforeend', `<div class="dd"><a href="${root}account/index.html">Личное</a><div class="sub">${[['Личный кабинет', 'account/index.html'],
    ['Избранное', 'index.html#vitrine'], ['Обращения', 'about/contacts.html'], ['Поддержать музей', 'support/index.html']].map(link).join('')}</div></div>`);
  const title = document.querySelector('main>section.phead:not(.slim):not(.nw-head) .wrap :is(h1,.h2)');
  if (title) title.insertAdjacentHTML('afterend', '<div class="ph-pills"><span>Основан в 2004 году</span><span>Москва</span><span>Патрон — Олимпийский комитет России</span></div>');
  const ready = () => requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('ready')));
  document.readyState === 'complete' ? ready() : addEventListener('load', ready);
  document.head.appendChild(Object.assign(document.createElement('script'), { src: root + 'assets/ui.js' }));
  foot.querySelector('[data-top]').onclick = e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); };
})();

/* Protection (requirements, appendix 1): no copying, no context menu, no image dragging. Form fields stay usable. */
(() => {
  /* selectstart often targets a text node, which has no closest() */
  const field = e => (e.target.closest ? e.target : e.target.parentElement)?.closest('input,textarea,select,[contenteditable],.lg');
  const s = document.createElement('style');
  s.textContent = 'body{-webkit-user-select:none;user-select:none}input,textarea,select,[contenteditable],.lg,.lg *{-webkit-user-select:text;user-select:text}img{-webkit-user-drag:none;-webkit-touch-callout:none}';
  document.head.appendChild(s);
  ['contextmenu', 'copy', 'cut', 'dragstart', 'selectstart'].forEach(n =>
    document.addEventListener(n, e => { if (!field(e)) e.preventDefault(); }));
})();
