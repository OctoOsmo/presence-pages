// One language at a time on the pages written in both (home, Pro, privacy, support): elements marked
// data-only="en" or "ru" show only in theirs. The language comes from ?lang=, then a link into the Russian half
// (#ru), then the choice made before, then the browser's first language. Loaded in <head>, so the page never
// shows both. Without scripts both are shown, as before. The calculators are one page per language
// (<html data-fixed>): there the switch is a link, and choosing it is remembered for the other pages.
(() => {
  const root = document.documentElement;
  const remember = (lang) => { try { localStorage.setItem('lang', lang); } catch {} };
  if (root.hasAttribute('data-fixed')) {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('[data-set-lang]');
      if (link) remember(link.dataset.setLang);
    });
    return;
  }
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch {}
  const asked = new URLSearchParams(location.search).get('lang');
  const hash = location.hash.slice(1);
  const browser = String((navigator.languages && navigator.languages[0]) || navigator.language || '').slice(0, 2).toLowerCase();
  const first = asked === 'ru' || asked === 'en' ? asked
    : hash === 'ru' ? 'ru' : hash === 'en' ? 'en'
    : saved === 'ru' || saved === 'en' ? saved
    : ['ru', 'uk', 'be', 'kk'].includes(browser) ? 'ru' : 'en';

  const title = document.querySelector('title');
  const titles = { en: title && title.textContent, ru: title && (title.dataset.ru || title.textContent) };

  function apply(lang) {
    root.classList.toggle('l-ru', lang === 'ru');
    root.classList.toggle('l-en', lang !== 'ru');
    root.lang = lang;
    if (title) title.textContent = titles[lang];
    for (const button of document.querySelectorAll('[data-set-lang]'))
      button.setAttribute('aria-pressed', String(button.dataset.setLang === lang));
  }

  apply(first);
  document.addEventListener('DOMContentLoaded', () => {
    apply(root.lang);
    for (const button of document.querySelectorAll('[data-set-lang]')) {
      button.addEventListener('click', () => {
        const lang = button.dataset.setLang;
        if (lang === root.lang) return;
        apply(lang);
        remember(lang);
        history.replaceState(null, '', location.pathname);
        window.scrollTo(0, 0);
      });
    }
  });
})();
