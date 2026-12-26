/* Sign in / sign up popup (tutu layout). Demo: nothing is sent, accounts live in this browser only. Loaded by ui.js. */
(() => {
  if (window.smsLogin) return;
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem('sms-' + k)) ?? d; } catch { return d; } };
  const set = (k, v) => { try { localStorage.setItem('sms-' + k, JSON.stringify(v)); } catch {} };
  const ADMIN = 'admin@smsport.demo';
  const css = document.createElement('style');
  css.textContent = `
.lg-veil{position:fixed;inset:0;z-index:200;background:rgba(6,22,56,.6);display:flex;overflow:auto;overscroll-behavior:contain;padding:16px;animation:lg-fade .22s ease}
.lg-veil.out{opacity:0;transition:opacity .18s}
html body .lg{position:relative;box-sizing:border-box;width:100%;max-width:480px;margin:auto;background:#fff;color:#131519;border-radius:24px;padding:28px 24px 26px;font:500 15px/1.45 Manrope,system-ui,sans-serif;text-align:left;box-shadow:0 28px 70px rgba(1,30,90,.35);animation:lg-up .28s cubic-bezier(.2,.8,.2,1)}
@keyframes lg-fade{from{opacity:0}}
@keyframes lg-up{from{opacity:0;transform:translateY(24px) scale(.97)}}
html body .lg :is(h2,p,form,label){margin:0;padding:0;text-transform:none;letter-spacing:normal}
html body .lg h2{font:800 21px/1.3 Manrope,system-ui,sans-serif;color:#131519;margin-bottom:18px;padding-right:56px;outline:0}
html body .lg button{font-family:Manrope,system-ui,sans-serif;cursor:pointer;transition:background-color .2s,color .2s,box-shadow .2s;text-transform:none;letter-spacing:normal}
html body .lg .lg-x{position:absolute;top:20px;right:18px;width:44px;height:44px;border:0;border-radius:50%;background:#e6eefd;color:#0259e4;display:flex;align-items:center;justify-content:center;padding:0}
html body .lg .lg-x:hover{background:#0259e4;color:#fff}
html body .lg label{display:block;margin-bottom:10px}
html body .lg input{display:block;box-sizing:border-box;width:100%;height:60px;border:2px solid transparent;border-radius:16px;background:#eff2f8;color:#131519;padding:0 18px;font:600 17px Manrope,system-ui,sans-serif;box-shadow:none;outline:0}
html body .lg input:hover{border-color:#cbd9f3}
html body .lg input:focus{border-color:#0259e4;background:#f4f7fd}
html body .lg input.ux-bad{border-color:#d52b1e}
html body .lg input.lg-code{text-align:center;font-size:26px;font-weight:800;letter-spacing:.5em;text-indent:.5em}
html body .lg .lg-go{display:block;width:100%;height:60px;border:0;border-radius:16px;background:#0259e4;color:#fff;font-weight:800;font-size:17px}
html body .lg .lg-go:hover{background:#0248b9;box-shadow:0 10px 22px rgba(2,89,228,.3)}
html body .lg .lg-legal{color:#5d6678;margin-top:26px}
html body .lg .lg-legal+.lg-legal{margin-top:16px}
html body .lg .lg-lnk{display:inline;border:0;background:none;padding:0;font:inherit;color:#0259e4}
html body .lg .lg-lnk:hover{color:#013a99;text-decoration:underline}
html body .lg .lg-sub{color:#5d6678;margin:-6px 0 16px;overflow-wrap:anywhere}
html body .lg .lg-demo{background:#eef3fd;border-radius:14px;padding:12px 16px;margin-bottom:12px}
html body .lg .lg-demo b{color:#0259e4;font-size:18px;letter-spacing:.12em}
html body .lg .lg-back{margin-top:16px}
.lg-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:210;width:max-content;max-width:calc(100vw - 32px);background:#0b1b3a;color:#fff;padding:13px 20px;border-radius:14px;font:700 14px/1.4 Manrope,system-ui,sans-serif;animation:lg-fade .2s}
@media(max-width:520px){.lg-veil{padding:10px}html body .lg{padding:78px 18px 22px}html body .lg h2{font-size:21px}html body .lg .lg-x{top:14px;right:14px;width:46px;height:46px}}
@media(prefers-reduced-motion:reduce){.lg-veil,html body .lg{animation:none}}`;
  document.head.appendChild(css);

  const toast = text => {
    document.querySelector('.lg-toast')?.remove();
    const t = Object.assign(document.createElement('div'), { className: 'lg-toast', textContent: text });
    t.setAttribute('role', 'status'); document.body.appendChild(t); setTimeout(() => t.remove(), 3000);
  };
  const phone = v => { let d = String(v || '').replace(/\D/g, ''); if (d.length === 10) d = '7' + d; else if (d.length === 11 && d[0] === '8') d = '7' + d.slice(1); return d; };
  /* one field for both: {email} or {phone}, null when it is neither */
  const parse = v => {
    v = v.trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return { email: v.toLowerCase() };
    return null;
  };
  const find = who => get('accounts', []).find(a => who.email ? a.email?.toLowerCase() === who.email : a.phone && '+' + phone(a.phone) === who.phone);
  const SVG = (s, body) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">${body}</svg>`;

  let veil = null, back = null;
  const close = () => {
    if (!veil) return;
    const v = veil; veil = null; v.classList.add('out'); setTimeout(() => v.remove(), 180);
    document.documentElement.style.overflow = ''; removeEventListener('keydown', key, true);
    if (location.hash === '#login') history.replaceState(null, '', location.pathname + location.search);
    back?.focus?.({ preventScroll: true });
  };
  const key = e => {
    if (e.key === 'Escape') { e.preventDefault(); return close(); }
    if (e.key !== 'Tab') return;
    const all = [...veil.querySelectorAll('button,input')], i = all.indexOf(document.activeElement);
    e.preventDefault(); all[i < 0 ? 0 : (i + (e.shiftKey ? -1 : 1) + all.length) % all.length].focus();
  };
  const enter = user => {
    set('user', user); close();
    location.reload();
  };

  window.smsLogin = () => {
    if (veil) return;
    back = document.activeElement;
    veil = document.createElement('div'); veil.className = 'lg-veil';
    veil.innerHTML = `<div class="lg" role="dialog" aria-modal="true" aria-labelledby="lgTitle"><button type="button" class="lg-x" aria-label="Закрыть">${SVG(22, '<path d="M5 5l14 14M19 5L5 19"/>')}</button><div class="lg-body"></div></div>`;
    document.body.appendChild(veil);
    document.documentElement.style.overflow = 'hidden';
    addEventListener('keydown', key, true);
    let downOut = false;
    veil.onpointerdown = e => { downOut = e.target === veil; };
    veil.onclick = e => { if (e.target === veil && downOut) close(); };
    veil.querySelector('.lg-x').onclick = close;
    const body = veil.querySelector('.lg-body');
    const $ = q => body.querySelector(q);
    const show = (html, focus = 'input') => { body.innerHTML = html; $(focus)?.focus({ preventScroll: true }); };
    const fail = (i, text) => { i.setCustomValidity(text); i.reportValidity(); i.addEventListener('input', () => i.setCustomValidity(''), { once: true }); };
    const onSubmit = fn => { $('form').onsubmit = e => { e.preventDefault(); fn(e.target.elements); }; };

    const start = (value = '') => {
      show(`<h2 id="lgTitle">Войдите или зарегистрируйтесь</h2>
        <form><label><input name="login" type="email" required maxlength="128" autocomplete="email" placeholder="Ваша почта" aria-label="Ваша почта"></label>
        <button type="submit" class="lg-go">Отправить код</button></form>
        <p class="lg-legal">Нажимая кнопку «Отправить код», вы принимаете <button type="button" class="lg-lnk" data-doc="terms">пользовательское соглашение</button></p>
        <p class="lg-legal"><button type="button" class="lg-lnk" data-doc="pd">Политика обработки персональных данных</button></p>`);
      const input = $('input'); input.value = value;
      body.querySelectorAll('[data-doc]').forEach(b => { b.onclick = () => doc(b.dataset.doc, input.value); });
      onSubmit(() => {
        const who = parse(input.value);
        if (!who) return fail(input, 'Введите почту в виде name@example.ru');
        code(who, input.value.trim());
      });
    };
    const doc = (kind, value) => {
      show(`<h2 id="lgTitle">${kind === 'pd' ? 'Обработка персональных данных' : 'Пользовательское соглашение'}</h2>
        <p class="lg-sub">${kind === 'pd' ? 'Это демонстрационный сайт. Имя и почта сохраняются только в вашем браузере, никуда не передаются и удаляются вместе с данными сайта.' : 'Это демонстрационный сайт. Аккаунт, заявки, заказы и платежи не настоящие и хранятся только в вашем браузере.'}</p>
        <button type="button" class="lg-go">Назад</button>`, '.lg-go');
      $('.lg-go').onclick = () => start(value);
    };
    const code = (who, typed) => {
      const sent = String(1000 + Math.floor(Math.random() * 9000));
      show(`<h2 id="lgTitle">Введите код</h2><p class="lg-sub"></p>
        <p class="lg-demo">Демонстрация: код никуда не отправляется.<br>Ваш код: <b>${sent}</b></p>
        <form><label><input name="code" class="lg-code" required inputmode="numeric" maxlength="4" autocomplete="one-time-code" aria-label="Код из 4 цифр"></label>
        <button type="submit" class="lg-go">Войти</button></form>
        <p class="lg-back"><button type="button" class="lg-lnk">Изменить почту</button></p>`);
      $('.lg-sub').textContent = who.email || who.phone;
      $('.lg-back button').onclick = () => start(typed);
      const input = $('input');
      input.oninput = () => { input.value = input.value.replace(/\D/g, ''); if (input.value.length === 4) input.form.requestSubmit(); };
      onSubmit(() => {
        if (input.value !== sent) return fail(input, 'Неверный код');
        let user = find(who);
        if (who.email === ADMIN) {
          const admin = { ...user, name: user?.name || 'Администратор', email: ADMIN, role: 'admin' };
          set('accounts', [...get('accounts', []).filter(a => a.email !== ADMIN), admin]);
          return enter(admin);
        }
        user ? enter(user) : name(who);
      });
    };
    const name = who => {
      show(`<h2 id="lgTitle">Как вас зовут?</h2><p class="lg-sub">Вы здесь впервые, заполните имя и фамилию.</p>
        <form><label><input name="first" required maxlength="40" autocomplete="given-name" placeholder="Имя" aria-label="Имя"></label>
        <label><input name="last" required maxlength="40" autocomplete="family-name" placeholder="Фамилия" aria-label="Фамилия"></label>
        <button type="submit" class="lg-go">Зарегистрироваться</button></form>`);
      onSubmit(f => {
        for (const i of [f.first, f.last]) if (!i.value.trim()) return fail(i, 'Заполните это поле');
        const user = { name: f.first.value.trim() + ' ' + f.last.value.trim(), ...who, role: 'user' };
        set('accounts', [...get('accounts', []), user]);
        enter(user);
      });
    };
    start();
  };

  /* header button of a guest and every sign in / sign up link */
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href],[data-login]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (!(a.matches('[data-login],header .me.guest') || /\/account\/(login|register|reset)\.html$/.test(a.pathname || ''))) return;
    e.preventDefault(); window.smsLogin();
  });
  const fromHash = () => { if (location.hash === '#login' && !get('user', null)) window.smsLogin(); };
  addEventListener('hashchange', fromHash);
  fromHash();
})();
