/* Demo sign in, sign up and reset: accounts live in this browser only, passwords are never stored. */
(() => {
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem('sms-' + k)) ?? d; } catch { return d; } };
  const set = (k, v) => { try { localStorage.setItem('sms-' + k, JSON.stringify(v)); } catch {} };
  const ADMIN = { name: 'Администратор', email: 'admin@smsport.demo', role: 'admin' };
  const form = document.querySelector('form'), kind = document.body.dataset.kind, el = n => form.elements[n];
  const fail = (name, text) => { const i = el(name); i.setCustomValidity(text); i.reportValidity(); i.addEventListener('input', () => i.setCustomValidity(''), { once: true }); };
  const enter = u => { set('user', u); location.href = 'index.html'; };
  form.addEventListener('submit', e => {
    e.preventDefault();
    const mail = el('email').value.trim(), accounts = get('accounts', []);
    const found = accounts.find(a => a.email.toLowerCase() === mail.toLowerCase()) || (mail.toLowerCase() === ADMIN.email ? ADMIN : null);
    if (kind === 'register') {
      const first = el('first').value.trim(), last = el('last').value.trim();
      if (!first) return fail('first', 'Заполните это поле');
      if (!last) return fail('last', 'Заполните это поле');
      if (found) return fail('email', 'Эта почта уже зарегистрирована');
      if (el('password').value !== el('repeat').value) return fail('repeat', 'Пароли не совпадают');
      const u = { name: first + ' ' + last, email: mail, role: 'user' };
      set('accounts', [...accounts, u]);
      return enter(u);
    }
    if (!found) return fail('email', 'Такой почты нет. Зарегистрируйтесь');
    if (kind === 'login') return enter(found);
    form.replaceWith(Object.assign(document.createElement('p'), { className: 'sub', textContent: 'В демонстрации письма не отправляются.' }));
  });
})();
