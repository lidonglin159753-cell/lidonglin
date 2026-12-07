(function () {
  try {
    const params = new URLSearchParams(location.search);
    if (params.get('notrack') === '1') localStorage.setItem('dl_notrack', '1');
    if (params.get('notrack') === '0') localStorage.removeItem('dl_notrack');
    if (localStorage.getItem('dl_notrack') === '1') return;
    if (location.hostname === '127.0.0.1' || location.hostname === 'localhost') return;
  } catch {
    return;
  }

  const ROUTE_LABELS = {
    '#home': '#home (首页)',
    '#projects': '#home (首页)',
    '#background': '#home (首页)',
    '#internet-projects': '#home (首页)',
    '#about': '#home (首页)',
    '#case-1': '#case-1 (指增归因与校准)',
    '#case-2': '#case-2 (硬科技行研)',
    '#case-3': '#case-3 (投前尽调)',
    '#case-5': '#case-5 (明镜台 MirrorDesk)',
    '#case-5-internet': '#case-5 (明镜台 MirrorDesk)',
    '#case-6': '#case-6 (RouteBuddy AI)',
    '#case-7': '#case-7 (固收+ BL实证)',
    '#case-8': '#case-8 (GiftRight 智能送礼)',
    '#resume': '#resume (在线简历)',
  };

  let lastRoute = '';
  let lastTs = 0;

  function resolveRoute(explicit) {
    if (explicit) return explicit;
    if (location.pathname.includes('ecommerce/case.html')) return '/ecommerce/case.html (跨境电商)';
    const h = location.hash || '#home';
    return ROUTE_LABELS[h] || (h.startsWith('#part-') ? lastRoute || '#home (首页)' : h);
  }

  function send(payload) {
    try {
      const body = JSON.stringify(payload);
      if (navigator.sendBeacon) {
        const blob = new Blob([body], { type: 'application/json' });
        if (navigator.sendBeacon('/api/track', blob)) return;
      }
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
      }).catch(() => {});
    } catch {}
  }

  window.__dlTrack = function (eventType, routeOrTarget) {
    const now = Date.now();
    const curLang = (typeof lang !== 'undefined' && lang === 'en') ? 'en' : 'zh';
    if (eventType === 'pageview') {
      const route = resolveRoute(routeOrTarget);
      if (route === lastRoute && now - lastTs < 3000) return;
      lastRoute = route;
      lastTs = now;
      send({
        event: 'pageview',
        route,
        lang: curLang,
        referrer: document.referrer || '',
      });
    } else if (eventType === 'click') {
      send({
        event: 'click',
        route: lastRoute || resolveRoute(),
        target: String(routeOrTarget || '').slice(0, 100),
        lang: curLang,
        referrer: '',
      });
    }
  };

  document.addEventListener('click', function (e) {
    const a = e.target && e.target.closest ? e.target.closest('a, button') : null;
    if (!a) return;
    if (a.id === 'print') {
      window.__dlTrack('click', 'print-resume-pdf');
      return;
    }
    if (a.classList && a.classList.contains('copy-email-btn')) {
      window.__dlTrack('click', 'copy-email:' + (a.dataset.email || ''));
      return;
    }
    if (a.classList && a.classList.contains('v23-tab')) {
      window.__dlTrack('click', 'filter-track:' + (a.dataset.filter || 'all'));
      return;
    }
    const href = a.getAttribute('href') || '';
    if (href.startsWith('mailto:')) {
      window.__dlTrack('click', 'mailto:' + href.slice(7));
    } else if (href.includes('routebuddy.lidonglin.com.cn')) {
      window.__dlTrack('click', 'outbound:routebuddy-live');
    } else if (href.includes('.pdf')) {
      window.__dlTrack('click', 'download-pdf:' + href.split('/').pop());
    } else if (a.target === '_blank' && href.endsWith('.png')) {
      window.__dlTrack('click', 'image:' + href);
    }
  }, true);

  if (location.pathname.includes('ecommerce/case.html')) {
    window.__dlTrack('pageview', '/ecommerce/case.html (跨境电商)');
  }
})();
