// Counts page opens with a free public counter (Abacus). It sends only a page name and a date: no names, answers or cookies.
// If the counter is down, the pages work as usual.
(() => {
  const NS = 'v0cb39e6ee2a6', API = 'https://abacus.jasoncameron.dev/';
  const oggi = () => new Date().toLocaleDateString('sv-SE', {timeZone: 'Europe/Rome'});
  window.CONTA = {NS, API, oggi};
  try {
    const page = {'': 'cliente', index: 'cliente', agenda: 'agenda', preventivo: 'preventivo'}[location.pathname.split('/').pop().replace('.html', '')];
    if (!page) return;
    const alan = new URLSearchParams(location.search).get('da') === 'alan';
    // keep Alan's mark when moving between the pages
    if (alan) document.querySelectorAll('a[href*="alan38tattoo"]').forEach(a => {
      const u = new URL(a.href);
      if (u.host === location.host) { u.searchParams.set('da', 'alan'); a.href = u; }
    });
    let mine = false;
    try { mine = localStorage.getItem('non-contare') === '1'; } catch {}
    // reloads, back and forward, and automated browsers are not new visits
    const nav = performance.getEntriesByType('navigation')[0];
    if (mine || navigator.webdriver || (nav && nav.type !== 'navigate')) return;
    const who = alan ? 'alan' : 'altri';
    for (const key of [page, oggi()])
      fetch(API + 'hit/' + NS + '/' + who + '.' + key, {mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true}).catch(() => {});
  } catch {}
})();
