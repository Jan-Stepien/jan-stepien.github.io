// Visitor statistics for snoutgames.com, sent to GoatCounter. No cookies, no outside script.
// SITE is the code chosen when the GoatCounter account was made. Empty: nothing is sent.
(function () {
  var SITE = 'snoutgames';
  var INSIDE = { studio: 1, site: 1, landing: 1 };   // our own pages, as named in the store links
  var params = new URLSearchParams(location.search);
  var clean = function (s) { return (s || '').replace(/[^a-z0-9_-]/gi, '').slice(0, 40); };
  var from = clean(params.get('c') || params.get('utm_source'));
  var page = location.pathname.replace(/index\.html$/, '');
  var game = page.split('/')[1] || 'home';
  var off = function () { try { return localStorage.getItem('nostats') === '1'; } catch (e) { return false; } };

  function send(hit) {
    if (!SITE || !/(^|\.)snoutgames\.com$/.test(location.hostname) || off()) return;
    if (navigator.webdriver) hit.b = 153;            // marked as a robot, so it is not counted
    hit.s = screen.width;
    hit.rnd = Math.random().toString(36).slice(2, 7);
    var url = 'https://' + SITE + '.goatcounter.com/count?' + new URLSearchParams(hit);
    if (!(navigator.sendBeacon && navigator.sendBeacon(url))) new Image().src = url;
  }

  // Something a visitor did, such as snoutCount('secretmender/trailer').
  window.snoutCount = function (name, source) {
    send({ p: name, t: name, e: 'true', r: source || '' });
  };
  // A visitor on the way to a store. The source is the channel (youtube, studio, ...).
  window.snoutStore = function (url) {
    var store = /^https:\/\/apps\.apple\.com\//.test(url) ? 'ios' : /^https:\/\/play\.google\.com\//.test(url) ? 'android' : '';
    if (store) snoutCount('store/' + (game === 'brand' ? 'goatrun' : game) + '/' + store, from || game);
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (a) snoutStore(a.href);
  });

  // The visit itself. go.html only passes people on, so it has no visit of its own.
  if (/\/go\.html$/.test(page)) return;
  var hit = { p: page, t: document.title, r: document.referrer };
  if (from && !INSIDE[from]) hit.q = '?utm_source=' + from + '&utm_campaign=' + (clean(params.get('utm_campaign')) || from);
  send(hit);
})();
