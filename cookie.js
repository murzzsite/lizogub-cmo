/* Cookie choice and the existing analytics counter. */
(function () {
  'use strict';
  const KEY = "cookie_notice_ok";
  const source = document.currentScript;
  const tracking = source && source.hasAttribute('data-metrika');
  const base = source && source.src ? new URL('.', source.src).href : '/';
  function loadMetrika() {
    if (!tracking || window.__ymLoaded) return;
    window.__ymLoaded = true;
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = Date.now();
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = "https://mc.yandex.ru/metrika/tag.js";
    document.head.appendChild(tag);
    window.ym(114606458, 'init', {"clickmap":true,"trackLinks":true,"accurateTrackBounce":true});
  }
  let choice;
  try { choice = localStorage.getItem(KEY); } catch (_) {}
  if (choice === 'yes') { loadMetrika(); return; }
  if (choice === 'no') return;
  function show() {
    let bar = null;
    if (!bar) {
      const styles = document.createElement('style');
      styles.textContent = ".consentBar{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:700px;margin:0 auto;box-sizing:border-box;display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding:14px 16px;font:14px/1.45 'Golos Text',Arial,sans-serif;background:#fff;color:#0b1b3a;border:1px solid #cbd2df;box-shadow:0 10px 30px #0b1b3a24}.consentBar p{margin:0;flex:1 1 260px}.consentBar a{color:inherit;text-decoration:underline}.consentBar__actions{display:flex;gap:8px;flex-wrap:wrap}.consentBar button{font:600 14px/1.2 'Golos Text',Arial,sans-serif;padding:11px 15px;min-height:44px;border:1px solid currentColor;cursor:pointer;background:#d5ac55;color:#0b1b3a;border-radius:999px}.consentBar [data-cookie-choice=\"no\"]{background:transparent;color:inherit}.consentBar button:focus-visible{outline:2px solid currentColor;outline-offset:3px}@media(max-width:480px){.consentBar__actions{width:100%}.consentBar button{flex:1}}" ;
      document.head.appendChild(styles);
      bar = document.createElement('div');
      bar.className = 'consentBar';
      bar.setAttribute('role','region');
      bar.setAttribute('aria-label','Уведомление о cookie');
      bar.innerHTML = '<p>Сайт хранит технические данные. С вашего согласия подключаем Яндекс Метрику для статистики посещений. <a href="' + base + 'privacy.html">Подробнее</a></p><div class="consentBar__actions"><button type="button" data-cookie-choice="yes">Принять</button><button type="button" data-cookie-choice="no">Только необходимые</button></div>';
      document.body.appendChild(bar);
    }
    bar.hidden = false;
    const accept = bar.querySelector('[data-cookie-choice="yes"], #cookieOk');
    const decline = bar.querySelector('[data-cookie-choice="no"], #cookieNo');
    function choose(value) {
      try { localStorage.setItem(KEY,value); } catch (_) {}
      bar.hidden = true;
      if (bar.classList.contains('consentBar')) bar.remove();
      if (value === 'yes') loadMetrika();
    }
    accept.addEventListener('click', () => choose('yes'));
    decline.addEventListener('click', () => choose('no'));
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded',show,{once:true});
})();
