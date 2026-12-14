/* Foit_23 — profile script */
(() => {
  'use strict';

  /* ----------------------------- год в футере ---------------------------- */

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ------------------------------- toast --------------------------------- */

  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2000);
  }

  /* --------------------------- копирование ника -------------------------- */

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // запасной вариант для небезопасного контекста
      const field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      document.body.removeChild(field);
      return ok;
    }
  }

  document.querySelectorAll('[data-copy]').forEach((el) => {
    el.addEventListener('click', async () => {
      const value = el.dataset.copy;
      const ok = await copyText(value);

      if (ok) {
        el.classList.add('is-copied');
        setTimeout(() => el.classList.remove('is-copied'), 500);
      }

      showToast(ok ? `скопировано · ${value}` : 'не удалось скопировать');
    });
  });

  /* -------------------- медленно плывущие иконки на фоне ----------------- */

  const layer = document.querySelector('[data-floaters]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (layer && !reduceMotion.matches) {
    const items = Array.from(layer.querySelectorAll('.floater'));
    const columns = window.innerWidth < 720 ? 3 : 5;

    items.forEach((el, index) => {
      el.style.setProperty('--s', `${28 + Math.random() * 34}px`);
      el.style.opacity = String(0.05 + Math.random() * 0.05);

      const colIndex = index % columns;
      const x = ((colIndex + 0.5) / columns) * 100 + (Math.random() - 0.5) * 10;
      const duration = 34 + Math.random() * 30;
      const delay = -(Math.random() * duration);
      const sway = 14 + Math.random() * 22;
      const spin = (Math.random() > 0.5 ? 1 : -1) * (6 + Math.random() * 10);
      const depth = Number(el.dataset.depth) || 1;

      el.style.left = `${x}%`;
      el.style.setProperty('--depth', String(depth));
      el.animate(
        [
          { transform: `translate3d(-50%, 70vh, 0) rotate(0deg)`, opacity: 0 },
          {
            offset: 0.12,
            transform: `translate3d(calc(-50% + ${sway / 2}px), 55vh, 0) rotate(${spin / 3}deg)`,
            opacity: 0.06,
          },
          {
            offset: 0.5,
            transform: `translate3d(calc(-50% - ${sway}px), 10vh, 0) rotate(${spin / 2}deg)`,
            opacity: 0.12,
          },
          {
            offset: 0.88,
            transform: `translate3d(calc(-50% + ${sway / 2}px), -45vh, 0) rotate(${spin}deg)`,
            opacity: 0.05,
          },
          {
            transform: `translate3d(calc(-50% + ${sway}px), -80vh, 0) rotate(${spin * 1.15}deg)`,
            opacity: 0,
          },
        ],
        {
          duration: duration * 1000,
          delay: delay * 1000,
          iterations: Infinity,
          easing: 'linear',
          fill: 'both',
        }
      );
    });

    // курсор слегка смещает плывущие иконки (параллакс)
    if (window.matchMedia('(hover: hover)').matches) {
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;

      window.addEventListener('pointermove', (event) => {
        targetX = (event.clientX / window.innerWidth - 0.5) * 2;
        targetY = (event.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });

      const tick = () => {
        currentX += (targetX - currentX) * 0.04;
        currentY += (targetY - currentY) * 0.04;
        layer.style.transform = `translate3d(${(-currentX * 18).toFixed(2)}px, ${(-currentY * 14).toFixed(2)}px, 0)`;
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }
})();
