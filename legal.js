/* Uygulama içindeki okuyucu, gereken bölümü doğrudan belgeden alır. */
(() => {
  const requested = new URLSearchParams(location.search).get('lang');
  const preferred = requested || navigator.language?.slice(0, 2).toLowerCase();
  const en = document.querySelector('section[lang="en"]');
  const lang = preferred === 'en' && en ? 'en' : 'tr';
  document.documentElement.lang = lang;
  for (const section of document.querySelectorAll('section[lang]')) {
    section.classList.toggle('on', section.lang === lang);
    if (section.lang === lang) document.title = section.querySelector('h1')?.textContent || document.title;
  }
  for (const link of document.querySelectorAll('.langs a')) {
    link.setAttribute('aria-current', String(link.dataset.l === lang));
  }
})();
