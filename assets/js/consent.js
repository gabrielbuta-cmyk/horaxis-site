/*
 * Horaxis website - cookie choice (2026-12-03).
 * Google Analytics is loaded ONLY after the visitor chooses "Accept analytics".
 * "Reject" is offered with the same weight. Without a choice nothing is loaded.
 * The choice is kept in this browser (localStorage "horaxis_consent" = "granted" | "denied")
 * and can be changed at any time on the Cookie Policy page (button "Change my cookie choice").
 * The old banner stored "true" for "essential cookies"; that was never a consent to analytics,
 * so such visitors are asked again.
 */
(function () {
  'use strict';

  var KEY = 'horaxis_consent';
  var GA_ID = 'G-P2VVF0VXL9';

  function read() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function write(value) {
    try { window.localStorage.setItem(KEY, value); } catch (e) { /* private mode: ask again next time */ }
  }

  function loadAnalytics() {
    if (window.__hxAnalyticsLoaded) return;
    window.__hxAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  // After a withdrawal: remove the Google Analytics cookies set earlier on this site.
  function removeAnalyticsCookies() {
    // Google Analytics sets its cookies on the highest domain that accepts them, so every
    // parent domain of this host is tried (".horaxis.com" on the live site).
    var parts = window.location.hostname.split('.');
    var domains = [''];
    for (var i = 0; i < parts.length - 1; i++) {
      var d = parts.slice(i).join('.');
      domains.push(d, '.' + d);
    }
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0 || name === '_gid') {
        domains.forEach(function (d) {
          document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }

  function removeBanner() {
    var b = document.getElementById('cookieBanner');
    if (b && b.parentNode) b.parentNode.removeChild(b);
  }

  function choose(value) {
    var before = read();
    write(value);
    removeBanner();
    if (value === 'granted') {
      loadAnalytics();
    } else {
      removeAnalyticsCookies();
      // Analytics already running on this page: a reload stops it.
      if (before === 'granted' && window.__hxAnalyticsLoaded) window.location.reload();
    }
  }

  function showBanner() {
    removeBanner();
    var d = document.createElement('div');
    d.id = 'cookieBanner';
    d.className = 'cookie-banner';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Cookie choice');
    d.style.display = 'block';
    d.innerHTML =
      '<h4>Cookies on this website</h4>' +
      '<p>With your permission we use Google Analytics to count visits and see which pages are read. ' +
      'It sets cookies and sends usage data to Google. Without your permission nothing of it is loaded. ' +
      '<a href="cookies.html" style="color:var(--orange);">Cookie Policy</a></p>' +
      '<button type="button" class="btn-accept" data-hx-consent="granted">Accept analytics</button>' +
      '<button type="button" class="btn-accept" data-hx-consent="denied" style="margin-top:10px;">Reject</button>';
    d.addEventListener('click', function (e) {
      var target = e.target;
      var value = target && target.getAttribute ? target.getAttribute('data-hx-consent') : null;
      if (value) choose(value);
    });
    document.body.appendChild(d);
  }

  // Used by the button on the Cookie Policy page.
  window.horaxisCookieSettings = function () {
    showBanner();
    return false;
  };

  function init() {
    var choice = read();
    if (choice === 'granted') {
      loadAnalytics();
    } else if (choice === 'denied') {
      // Google Analytics may write its cookie once more while a page with it unloads,
      // so leftovers are removed on every page load after a "Reject".
      removeAnalyticsCookies();
    } else {
      showBanner();
    }
    var links = document.querySelectorAll('[data-cookie-settings]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (e) {
        e.preventDefault();
        showBanner();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
