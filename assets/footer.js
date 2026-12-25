/* The blue footer, one for every page: load this script after the page's <footer>. */
(() => {
  const root = document.currentScript.src.replace(/assets\/footer\.js.*$/, '');
  const foot = document.querySelector('footer') || document.body.appendChild(document.createElement('footer'));
  const link = ([text, to]) => `<a href="${to.startsWith('#') ? to : root + to}">${text}</a>`;
  const column = (title, list) => `<div><h4>${title}</h4>${list.map(link).join('')}</div>`;

  const style = document.createElement('style');
  style.textContent = `
footer.bf{display:block;margin:0;padding:56px clamp(18px,3vw,60px) 28px;background:#0259e4;color:#fff;border:0;text-align:left;font:500 15px/1.6 Manrope,system-ui,sans-serif}
.bf .cols{display:grid;grid-template-columns:1.5fr 1fr 1fr 1.3fr;gap:40px;align-items:start}
.bf .brand{display:flex;align-items:center;gap:14px;font-size:20px;font-weight:800;line-height:1.25;color:#fff;text-decoration:none}
.bf .brand img{width:56px;height:56px;flex:none;border-radius:14px;box-shadow:0 0 0 2px #fff}
.bf .brand:hover{opacity:.82}
.bf p{margin:18px 0 0;max-width:340px;color:#d6e4ff}
.bf h4{margin:0 0 14px;font:800 12px/1 Manrope,system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#a9c6ff}
.bf div>a:not(.brand),.bf .big{display:table;color:#fff;text-decoration:none;padding:3px 0;border-bottom:2px solid transparent;transition:border-color .2s}
.bf div>a:not(.brand):hover{border-color:#fff}
.bf .big{font-size:24px;font-weight:800}
.bf .low{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:44px;padding-top:22px;border-top:1px solid rgba(255,255,255,.28);font-size:13px;color:#d6e4ff}
.bf .low a{color:#fff;text-decoration:none;font-weight:700}
.bf .low a:hover{text-decoration:underline}
@media(max-width:900px){.bf .cols{grid-template-columns:1fr 1fr;gap:32px}}
@media(max-width:560px){.bf .cols{grid-template-columns:1fr}.bf{padding-top:40px}}`;
  document.head.appendChild(style);

  foot.className = 'bf';
  foot.removeAttribute('style');
  foot.innerHTML = `
<div class="cols">
  <div>
    <a class="brand" href="${root}index.html"><img src="${root}assets/logo.svg" alt="">Современный<br>музей спорта</a>
    <p>Учредитель — Объединение «Диалог-Конверсия».</p>
  </div>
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
</div>
<div class="low"><span>© Современный музей спорта. Материал является объектом авторских прав и охраняется законодательством об интеллектуальной собственности. Воспроизведение, распространение и иное использование допускается только с письменного согласия правообладателя и со ссылкой на источник: smsport.ru</span><a href="#" data-top>Наверх ↑</a></div>`;
  foot.querySelector('[data-top]').onclick = e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); };
})();

/* Protection (requirements, appendix 1): no copying, no context menu, no image dragging. Form fields stay usable. */
(() => {
  const field = e => e.target.closest && e.target.closest('input,textarea,select,[contenteditable]');
  const s = document.createElement('style');
  s.textContent = 'body{-webkit-user-select:none;user-select:none}input,textarea,select,[contenteditable]{-webkit-user-select:text;user-select:text}img{-webkit-user-drag:none;-webkit-touch-callout:none}';
  document.head.appendChild(s);
  ['contextmenu', 'copy', 'cut', 'dragstart', 'selectstart'].forEach(n =>
    document.addEventListener(n, e => { if (!field(e)) e.preventDefault(); }));
})();
