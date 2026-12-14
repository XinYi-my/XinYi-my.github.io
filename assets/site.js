(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('language-toggle');
  const menu = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  const navLinks = [...nav.querySelectorAll('a')];
  function closeMenu() { nav.classList.remove('is-open'); menu.setAttribute('aria-expanded', 'false'); }
  function applyLanguage(language, save = false) {
    const lang = language === 'zh' ? 'zh' : 'en';
    root.dataset.language = lang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = lang === 'zh' ? '黄欣怡 | 个人学术主页' : 'Xinyi Huang | Academic Homepage';
    toggle.textContent = lang === 'zh' ? 'English' : '简体中文';
    toggle.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换至简体中文');
    menu.setAttribute('aria-label', lang === 'zh' ? '展开或收起导航' : 'Toggle navigation');
    document.querySelectorAll('[data-alt-en]').forEach(image => { image.alt = image.dataset[lang === 'zh' ? 'altZh' : 'altEn']; });
    if (save) { try { localStorage.setItem('xinyi-language', lang); } catch (_) {} }
  }
  let saved = 'en';
  try { saved = localStorage.getItem('xinyi-language') || 'en'; } catch (_) {}
  applyLanguage(saved);
  toggle.addEventListener('click', () => applyLanguage(root.dataset.language === 'zh' ? 'en' : 'zh', true));
  menu.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open); menu.setAttribute('aria-expanded', String(open));
  });
  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.querySelectorAll('a[href="#top"]').forEach(link => link.addEventListener('click', event => {
    const pane = document.getElementById('main-content');
    if (window.matchMedia('(min-width: 821px)').matches && pane) {
      event.preventDefault();
      pane.scrollTo({top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
      closeMenu();
    }
  }));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); menu.focus(); } });
  window.matchMedia('(min-width: 821px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!visible.length) return;
      navLinks.forEach(link => { if (link.hash === '#' + visible[0].target.id) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
    }, { rootMargin: '-85px 0px -45% 0px', threshold: [0, .1, .5] });
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
  }
})();
