// Corner Cup — shared behaviour
(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');

  // Sticky header border
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile nav
  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.nav-links a').forEach(a =>
      a.addEventListener('click', () => {
        document.body.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  // Scroll reveal
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add('is-in'));
  }

  // Open / closed badge (Mon–Fri 7–16, Sat–Sun 8–15)
  const badge = document.querySelector('[data-open-status]');
  if (badge) {
    const now = new Date();
    const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
    const weekend = d === 0 || d === 6;
    const open = weekend ? h >= 8 && h < 15 : h >= 7 && h < 16;
    badge.textContent = open ? 'Open now' : 'Closed — see you tomorrow';
    badge.classList.toggle('is-closed', !open);
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach(el => (el.textContent = new Date().getFullYear()));
})();
