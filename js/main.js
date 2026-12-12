/* Portfolio: theme, hero entrance, scroll reveals, compare slider, custom cursor */
(() => {
  'use strict';
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme ---------- */
  const Theme = {
    key: 'theme',
    init() {
      let saved = null;
      try { saved = localStorage.getItem(this.key); } catch (e) {}
      if (saved) root.dataset.theme = saved;
      document.getElementById('theme').addEventListener('click', () => {
        const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
        root.dataset.theme = dark ? 'light' : 'dark';
        try { localStorage.setItem(this.key, root.dataset.theme); } catch (e) {}
      });
    }
  };

  /* ---------- Compare slider ---------- */
  const Compare = {
    init() {
      document.querySelectorAll('.compare').forEach(box => {
        const input = box.querySelector('input');
        const set = () => box.style.setProperty('--pos', input.value + '%');
        input.addEventListener('input', set);
      });
    }
  };

  /* ---------- Motion (GSAP) ---------- */
  const Motion = {
    hero() {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.nav', { yPercent: -100, duration: .6 })
        .from('h1 .ln > span', { yPercent: 110, duration: 1, stagger: .12 }, '-=.2')
        .from('[data-hero]', { y: 24, opacity: 0, duration: .7, stagger: .1 }, '-=.6')
        .from('[data-hero-fig] img', { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'power3.inOut' }, '-=1.1')
        .from('[data-hero-fig] figcaption', { opacity: 0, duration: .5 }, '-=.3');
    },
    cards() {
      gsap.registerPlugin(ScrollTrigger);
      document.querySelectorAll('[data-card]').forEach(card => {
        const media = card.querySelector('.media, .compare');
        const rest = card.querySelectorAll('.meta, p, blockquote');
        const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 85%', once: true } });
        tl.from(media, { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: 'power3.inOut' })
          .from(rest, { y: 18, opacity: 0, duration: .55, ease: 'power3.out', stagger: .08 }, '-=.4');
      });
      gsap.from('.skills li', { y: 28, opacity: 0, duration: .6, stagger: .1, ease: 'power3.out',
        scrollTrigger: { trigger: '.skills', start: 'top 85%', once: true } });
    }
  };

  /* ---------- Custom cursor ---------- */
  const Cursor = {
    init() {
      const el = document.querySelector('.cursor');
      const label = el.firstElementChild;
      const x = gsap.quickTo(el, 'x', { duration: .35, ease: 'power3' });
      const y = gsap.quickTo(el, 'y', { duration: .35, ease: 'power3' });
      addEventListener('pointermove', e => { el.classList.add('on'); x(e.clientX); y(e.clientY); });
      document.addEventListener('pointerleave', () => el.classList.remove('on'));
      const grow = (size, bg, text) => {
        label.textContent = text || '';
        el.classList.toggle('hover', !!text);
        gsap.to(el, { width: size, height: size, margin: -size / 2 + 'px 0 0 ' + -size / 2 + 'px',
          backgroundColor: bg, duration: .28, ease: 'power3.out', overwrite: 'auto' });
      };
      document.querySelectorAll('[data-cursor]').forEach(t => {
        t.addEventListener('pointerenter', () => grow(88, t.dataset.cursor ? 'var(--accent)' : 'transparent', t.dataset.cursor));
        t.addEventListener('pointerleave', () => grow(44, 'transparent', ''));
      });
      document.querySelectorAll('a:not([data-cursor]), button').forEach(t => {
        t.addEventListener('pointerenter', () => grow(64, 'transparent', ''));
        t.addEventListener('pointerleave', () => grow(44, 'transparent', ''));
      });
    }
  };

  Theme.init();
  Compare.init();
  if (!window.gsap) return;                // CDN blocked: content stays visible
  if (reduce) return;                      // reduced motion: no animation, no cursor
  Motion.hero();
  if (window.ScrollTrigger) Motion.cards();
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) Cursor.init();
})();
