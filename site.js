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
  window.matchMedia('(min-width: 1001px)').addEventListener('change', closeMenu);
}