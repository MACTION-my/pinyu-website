const menu = document.querySelector('.mobile-menu');
const nav = document.getElementById('primary-nav');

if (menu && nav) {
  const closeMenu = () => {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', '打开导航菜单');
    nav.classList.remove('is-open');
  };
  menu.hidden = false;
  menu.addEventListener('click', () => {
    if (menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    } else {
      menu.setAttribute('aria-expanded', 'true');
      menu.setAttribute('aria-label', '关闭导航菜单');
      nav.classList.add('is-open');
    }
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  window.matchMedia('(min-width: 1181px)').addEventListener('change', closeMenu);
}
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const formatter = new Intl.NumberFormat('en-MY', { maximumFractionDigits: 0 });
  const animateNumber = element => {
    const target = Number(element.dataset.count);
    if (!Number.isFinite(target)) return;
    const start = performance.now();
    function frame(time) {
      const progress = Math.min((time - start) / 1250, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = formatter.format(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };
  const countObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      animateNumber(entry.target);
      countObserver.unobserve(entry.target);
    }
  }, { threshold: 0.5 });
  document.querySelectorAll('.count-number').forEach(element => countObserver.observe(element));
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('has-entered');
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('.owner-grid article, .method-grid article, .learning-grid article, .course-case, .participant-wall, .card-copy, .why-grid article, .why-case-grid article, .result-grid article').forEach(element => revealObserver.observe(element));
}
