(() => {
  'use strict';
  // Mesure d'audience Umami (sans cookie), chargee seulement apres un « Accepter » explicite.
  // Sans choix, apres un refus, ou avec Ne pas me suivre / Global Privacy Control : aucune requete.
  var KEY = 'kakelab-analytics-choice';
  var SITE = 'd1efff85-7bcd-4493-875b-ecb80fc78023';
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
  var en = /^\/en(\/|$)/.test(location.pathname) || (document.documentElement.lang || '').indexOf('en') === 0;
  var t = function (fr, e) { return en ? e : fr; };
  var get = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  var set = function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} };
  var loaded = false;
  var load = function () {
    if (loaded) return; loaded = true;
    var s = document.createElement('script');
    s.defer = true; s.src = 'https://cloud.umami.is/script.js';
    s.setAttribute('data-website-id', SITE);
    s.setAttribute('data-domains', 'kakelab-africa.pages.dev');
    s.setAttribute('data-do-not-track', 'true');
    document.head.appendChild(s);
  };
  var box = null;
  var css = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:60;max-width:640px;margin:0 auto;background:#fff;color:#18323a;border:1px solid #b9d8cc;border-radius:16px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.2);font:14px/1.5 system-ui,sans-serif';
  var btn = function (label, primary, fn) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = label;
    b.style.cssText = 'margin:8px 8px 0 0;padding:10px 14px;min-height:44px;border-radius:10px;font:600 14px system-ui,sans-serif;cursor:pointer;border:1px solid #1c7566;' + (primary ? 'background:#1c7566;color:#fff' : 'background:#fff;color:#1c4f45');
    b.addEventListener('click', fn); return b;
  };
  var close = function () { if (box) { box.remove(); box = null; } prefs(); };
  var choose = function (v) { set(v); if (v === 'yes') load(); close(); };
  var show = function () {
    if (box) return;
    box = document.createElement('aside'); box.setAttribute('role', 'region'); box.setAttribute('aria-label', t('Mesure d\u2019audience', 'Audience measurement')); box.style.cssText = css;
    var p = document.createElement('p'); p.style.margin = '0';
    p.textContent = t('Voulez-vous nous aider \u00e0 savoir combien de personnes visitent KAK\u00c8LAB ? Mesure Umami, sans cookie, sans compte, donn\u00e9es h\u00e9berg\u00e9es dans l\u2019Union europ\u00e9enne. Rien n\u2019est envoy\u00e9 si vous refusez.', 'Help us know how many people visit KAK\u00c8LAB? Umami measurement, no cookie, no account, data hosted in the European Union. Nothing is sent if you decline.');
    box.appendChild(p);
    box.appendChild(btn(t('Accepter', 'Accept'), true, function () { choose('yes'); }));
    box.appendChild(btn(t('Refuser', 'Decline'), false, function () { choose('no'); }));
    document.body.appendChild(box);
  };
  var pb = null;
  var prefs = function () {
    if (pb) return;
    pb = document.createElement('button'); pb.type = 'button'; pb.textContent = t('Mesure d\u2019audience', 'Audience measurement');
    pb.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:40;padding:4px 8px;min-height:24px;border-radius:8px;border:1px solid #b9d8cc;background:#fff;color:#1c4f45;font:12px system-ui,sans-serif;cursor:pointer;opacity:.85';
    pb.addEventListener('click', function () { show(); });
    document.body.appendChild(pb);
  };
  var init = function () {
    var c = get();
    if (c === 'yes') { load(); prefs(); } else if (c === 'no') { prefs(); } else { show(); }
  };
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
