// Count clicks on PDF links (CV, papers, course notes) and on outbound links
// (arXiv, journals, GitHub, LinkedIn...) as GoatCounter events.
// Page views are counted by GoatCounter's own count.js; this only adds clicks.
(function () {
  function track(event) {
    var link = event.target.closest && event.target.closest('a[href]');
    if (!link || !window.goatcounter || !window.goatcounter.count) return;

    var url;
    try { url = new URL(link.href, window.location.href); } catch (e) { return; }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

    var isPdf = /\.pdf$/i.test(url.pathname);
    var isOutbound = url.host !== window.location.host;
    if (!isPdf && !isOutbound) return;

    var label = (link.textContent || link.title || '').replace(/\s+/g, ' ').trim();
    if (!label && link.closest('.social-icons')) label = 'Header icon';

    window.goatcounter.count({
      // Internal PDFs keep their path; outbound links are shown as host + path.
      path: isOutbound ? url.host + url.pathname : url.pathname,
      title: label || url.pathname,
      event: true,
    });
  }

  document.addEventListener('click', track);
  // Middle click (open in a new tab) does not fire "click".
  document.addEventListener('auxclick', function (event) {
    if (event.button === 1) track(event);
  });
})();
