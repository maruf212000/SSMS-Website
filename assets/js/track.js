// Google Analytics 4 Measurement ID. Empty string switches tracking off.
var GA_ID = 'G-W3QDZ6Y9MF';

(function () {
  if (!GA_ID || !/ssmsengineers\.com$/.test(location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', GA_ID);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    var name = /^https:\/\/wa\.me/.test(href) ? 'whatsapp_click'
      : /^tel:/.test(href) ? 'phone_click'
      : /^mailto:/.test(href) ? 'email_click'
      : /\.pdf$/i.test(href) ? 'brochure_download' : '';
    if (name) gtag('event', name, { page_path: location.pathname });
  });

  // Count a lead only when the thank-you page follows a real form submit.
  document.addEventListener('submit', function (e) {
    if (e.target.getAttribute('data-netlify') === null) return;
    var field = e.target.elements.product;
    sessionStorage.setItem('lead', (field && field.value) || 'general');
  });
  var lead = sessionStorage.getItem('lead');
  if (lead && /^\/thank-you/.test(location.pathname)) {
    gtag('event', 'generate_lead', { product: lead });
    sessionStorage.removeItem('lead');
  }
})();
