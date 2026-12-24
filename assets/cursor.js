/* A ball on the mouse pointer that changes the colour of whatever is under it. No trail, no animation. Mouse only. */
(() => {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;

  const ball = document.createElement('div');
  ball.setAttribute('aria-hidden', 'true');
  ball.style.cssText = 'position:fixed;left:0;top:0;width:24px;height:24px;margin:-12px 0 0 -12px;border-radius:50%;background:#fda61b;mix-blend-mode:difference;z-index:2147483647;pointer-events:none;display:none';
  document.body.appendChild(ball);

  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    ball.style.display = 'block';
    ball.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { ball.style.display = 'none'; });
})();
