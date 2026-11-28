(() => {
  'use strict';
  const init = () => {
    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
    const root = document.documentElement, preference = matchMedia('(prefers-reduced-motion: reduce)'), fine = matchMedia('(hover: hover) and (pointer: fine)');
    const hero = $('.hero'), portrait = $('.hero-portrait'), toggle = $('.motion-toggle'), parallax = $$('[data-parallax]');
    const animations = new Set(), visible = new Set();
    let enabled = !preference.matches, choice = null, frame = 0, x = 0, y = 0;
    const animate = (el, frames, options = {}) => {
      if (!enabled || !el?.animate) return;
      const a = el.animate(frames, { duration: 650, easing: 'cubic-bezier(.16,1,.3,1)', ...options });
      animations.add(a);
      a.finished.then(() => animations.delete(a), () => animations.delete(a));
    };
    const render = () => {
      frame = 0;
      if (!enabled || document.hidden) return;
      for (const el of visible) {
        if (!el.hasAttribute('data-parallax')) continue;
        const b = el.getBoundingClientRect(), speed = Math.max(-.16, Math.min(.16, Number(el.dataset.parallax) || 0));
        const offset = Math.max(-32, Math.min(32, (innerHeight / 2 - b.top - b.height / 2) * speed));
        el.style.translate = `0 ${offset.toFixed(2)}px`;
      }
      if (portrait && visible.has(hero)) portrait.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
    };
    const schedule = () => { if (enabled && !document.hidden && !frame) frame = requestAnimationFrame(render); };
    const sync = () => {
      enabled = choice === null ? !preference.matches : choice;
      root.dataset.motion = enabled ? 'on' : 'off';
      if (toggle) { toggle.setAttribute('aria-pressed', String(!enabled)); toggle.textContent = `Chuyển động: ${enabled ? 'bật' : 'tắt'}`; }
      if (!enabled) {
        animations.forEach(a => a.cancel()); cancelAnimationFrame(frame); frame = 0;
        parallax.forEach(el => el.style.removeProperty('translate')); portrait?.style.removeProperty('transform');
      } else schedule();
    };
    toggle?.addEventListener('click', () => { choice = !enabled; sync(); });
    if (preference.addEventListener) preference.addEventListener('change', sync); else preference.addListener(sync);
    sync();
    // A single stage-cue sequence opens the photograph, then lands the artist name.
    animate(portrait, [{ clipPath: 'inset(0 85% 0 0)', opacity: .5 }, { clipPath: 'inset(0)', opacity: 1 }], { duration: 800 });
    animate($('.hero-title'), [{ clipPath: 'inset(0 0 100% 0)', transform: 'translateY(12px)' }, { clipPath: 'inset(0)', transform: 'translateY(0)' }], { delay: 130, duration: 700 });
    animate($('.hero-copy'), [{ opacity: .25 }, { opacity: 1 }], { delay: 250, duration: 500 });
    animate($('.hero-bottom'), [{ opacity: .35 }, { opacity: 1 }], { delay: 350, duration: 500 });
    if ('IntersectionObserver' in window) {
      const viewport = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target); }); schedule();
      });
      new Set([hero, ...parallax].filter(Boolean)).forEach(el => viewport.observe(el));
      const reveal = new IntersectionObserver(entries => entries.forEach(e => {
        if (!e.isIntersecting) return;
        reveal.unobserve(e.target);
        animate(e.target, [{ clipPath: e.target.dataset.reveal === 'right' ? 'inset(0 0 0 16%)' : 'inset(0 16% 0 0)', opacity: .65 }, { clipPath: 'inset(0)', opacity: 1 }]);
      }), { threshold: .18 });
      $$('[data-reveal]').forEach(el => reveal.observe(el));
    }
    addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', schedule, { passive: true });
    document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; } else schedule(); });
    hero?.addEventListener('pointermove', e => {
      if (!enabled || !fine.matches) return;
      const b = hero.getBoundingClientRect();
      x = Math.max(-6, Math.min(6, ((e.clientX - b.left) / b.width - .5) * 12));
      y = Math.max(-6, Math.min(6, ((e.clientY - b.top) / b.height - .5) * 12)); schedule();
    });
    hero?.addEventListener('pointerleave', () => { x = y = 0; schedule(); });
    const menu = $('.menu-toggle'), nav = $('#site-nav');
    const closeMenu = () => { menu?.setAttribute('aria-expanded', 'false'); nav?.classList.remove('is-open'); };
    menu?.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open)); nav?.classList.toggle('is-open', open);
    });
    nav?.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
    const dialog = $('.gallery-dialog'), image = dialog?.querySelector('.dialog-image'), caption = dialog?.querySelector('.dialog-caption');
    if (dialog && image && typeof dialog.showModal === 'function') {
      $$('.gallery-frame').forEach(button => button.addEventListener('click', () => {
        const source = button.dataset.image || button.dataset.full || button.querySelector('img')?.src;
        if (!source) return;
        const label = button.dataset.caption || button.querySelector('img')?.alt || 'DJ RIAN biểu diễn';
        image.src = source; image.alt = label; if (caption) caption.textContent = label;
        if (!dialog.open) dialog.showModal();
        animate(image, [{ opacity: .45, transform: 'scale(.98)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 280 });
      }));
      dialog.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', e => {
        if (e.target !== dialog) return;
        const b = dialog.getBoundingClientRect();
        if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dialog.close();
      });
    }
    $('.copy-phone')?.addEventListener('click', async () => {
      const status = $('.copy-status');
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText('0896387033');
        if (status) status.textContent = 'Đã sao chép số 0896387033.';
      } catch { if (status) status.textContent = 'Số điện thoại: 0896387033. Bạn có thể chọn và sao chép số này.'; }
    });
    if ('IntersectionObserver' in window && nav) {
      const links = [...nav.querySelectorAll('a[href^="#"]')], sections = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean), active = new Set();
      const observer = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) active.add(e.target); else active.delete(e.target); });
        const current = [...active].sort((a, b) => Math.abs(a.getBoundingClientRect().top) - Math.abs(b.getBoundingClientRect().top))[0];
        if (!current) return;
        links.forEach(a => { const match = a.hash === `#${current.id}`; a.classList.toggle('is-active', match); if (match) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
      }, { rootMargin: '-10% 0px -45% 0px' });
      sections.forEach(s => observer.observe(s));
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
})();
