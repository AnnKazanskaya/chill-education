/* Перед оплатой спрашиваем имя и контакт и шлём их в чат заявок.
   Платёжные ссылки на сайте общие для всех, поэтому из уведомления об оплате
   не видно, кто заплатил. Сообщение «переходит к оплате» приходит прямо перед
   оплатой, и по сумме и времени понятно, кому начислять уроки. */
(function () {
  var LEAD_URL = 'https://api.chill.education/functions/v1/site-lead';
  var PACKS = {
    // новогодняя скидка 20%: третье значение включает напоминание об условиях
    'NnNnCxt8jk-vP7BIQIRztQ': ['Chill Basic, 4 урока, скидка 20%', '8 000 ₽', 1],
    'JO9Wz7eSt0mSXLdG8_LhBA': ['Chill Plus, 8 уроков, скидка 20%', '14 800 ₽', 1],
    'QmJO6mvGM0uxe7JlAeFVig': ['Chill Pro, 12 уроков, скидка 20%', '19 200 ₽', 1],
    'ea871750ed0c4afea7d2e93d452f4296': ['Chill Basic, 4 урока, скидка 20%', '44 000 ₸ или 100 $', 1],
    '52077f018c95474d860e9076d3b62f4b': ['Chill Plus, 8 уроков, скидка 20%', '80 000 ₸ или 180 $', 1],
    '914dc2dac67a469696f1c3c58a9a3179': ['Chill Pro, 12 уроков, скидка 20%', '104 000 ₸ или 232 $', 1],
    'IJ5CYQT_80qchN6GTH9gxQ': ['Chill Basic, 4 урока', '10 000 ₽'],
    'c0X_kCPw10GxbX0BI-C_zA': ['Chill Plus, 8 уроков', '18 500 ₽'],
    'u2elBhEeyEKnsw4ucnqlPw': ['Chill Pro, 12 уроков', '24 000 ₽'],
    'pT8jy4baDUqMwCttL4lbiw': ['Custom Basic, 4 урока', '13 000 ₽'],
    'pm-LCvQZ2UyU4XD2yU-fdg': ['Custom Plus, 8 уроков', '24 500 ₽'],
    'NCmorj6rAkS41q1GI-b5SQ': ['Custom Pro, 12 уроков', '33 000 ₽'],
    '50c11d42c7564a398eaddd9606ef6cad': ['Chill Basic, 4 урока', '55 000 ₸ или 125 $'],
    'acd04eeb774c4f93aa65cf44e178ffdd': ['Chill Plus, 8 уроков', '100 000 ₸ или 225 $'],
    '2004691b4c21403380f2d79dab49a30e': ['Chill Pro, 12 уроков', '130 000 ₸ или 290 $'],
    '63c744d9b7a54209808e51232b136754': ['Custom Basic, 4 урока', '72 000 ₸ или 165 $'],
    'b8078699487a4001ab367338521dd1ad': ['Custom Plus, 8 уроков', '132 000 ₸ или 300 $'],
    '520a0dbda15d45e5b87840d90cca2cc8': ['Custom Pro, 12 уроков', '180 000 ₸ или 400 $']
  };
  var PAY_RE = /^https:\/\/(auth\.robokassa\.ru|c\.tiptoppay\.kz)\//;
  var open = false;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function saved() { try { return JSON.parse(localStorage.getItem('chill_payer') || '{}') || {}; } catch (e) { return {}; } }
  function utm() {
    try {
      var s = JSON.parse(localStorage.getItem('chill_utm') || 'null');
      if (s && s.utm && Date.now() - s.ts < 7 * 864e5) return Object.keys(s.utm).map(function (k) { return 'UTM ' + k.slice(4) + ': ' + s.utm[k]; }).join('\n');
    } catch (e) {}
    return '';
  }

  function ask(url) {
    if (open) return;
    open = true;
    var id = url.split(/[?#]/)[0].split('/').pop();
    var pack = PACKS[id] || ['Пакет не определён', ''];
    var service = /robokassa/.test(url) ? 'Робокасса' : 'TipTop Pay';
    // для тенге и долларов ссылка одна: берём цену в той валюте, которую человек выбрал на странице
    var cur = ''; try { cur = typeof curCurrency === 'string' ? curCurrency : ''; } catch (x) {}
    var both = pack[1].split(' или ');
    if (both.length === 2 && (cur === 'KZT' || cur === 'USD')) pack = [pack[0], cur === 'KZT' ? both[0] : both[1]];
    var me = saved();
    var inp = 'width:100%;box-sizing:border-box;border:none;outline:none;font-family:Manrope,sans-serif;font-size:16px;font-weight:500;padding:14px 16px;border-radius:12px;background:#F4F5FC;color:#1A1E33;margin-bottom:10px';
    var wrap = document.createElement('div');
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.style.cssText = 'position:fixed;inset:0;background:rgba(26,30,51,.55);display:flex;align-items:center;justify-content:center;padding:20px;z-index:200;font-family:Manrope,sans-serif';
    wrap.innerHTML =
      '<form novalidate style="position:relative;background:#fff;border-radius:24px;padding:28px 26px 24px;max-width:430px;width:100%;box-sizing:border-box;box-shadow:0 30px 70px -30px rgba(0,0,0,.45);text-align:left">' +
        '<button type="button" data-x aria-label="Закрыть" style="position:absolute;top:14px;right:14px;width:36px;height:36px;border:none;border-radius:50%;background:#F4F5FC;color:#5A5F7D;font-size:20px;line-height:1;cursor:pointer">×</button>' +
        '<h3 class="h-nunito" style="font-family:Nunito,Manrope,sans-serif;font-weight:900;font-size:20px;letter-spacing:-.4px;color:#1A1E33;margin:0 30px 8px 0">Кому зачислить уроки?</h3>' +
        '<p style="font-size:15px;line-height:1.55;color:#5A5F7D;margin:0 0 14px">Оставь имя и контакт, чтобы мы сразу поняли, от кого пришла оплата.</p>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;background:#EEF1FF;border-radius:12px;padding:12px 16px;margin:0 0 14px">' +
          '<span style="font-size:14.5px;line-height:1.35;color:#1A1E33;font-weight:600">' + esc(pack[0]) + '</span>' +
          (pack[1] ? '<span style="font-size:15px;line-height:1.35;color:#2440D9;font-weight:800;white-space:nowrap;text-align:right">' + esc(pack[1]).split(' или ').map(function (x) { return x.replace(/ /g, '\u00a0'); }).join('<br>') + '</span>' : '') +
        '</div>' +
        (pack[2] ? '<p style="font-size:14px;line-height:1.5;color:#8E1017;background:#FDE9EA;border-radius:12px;padding:10px 14px;margin:0 0 14px">Скидка действует для новых учеников и только на первый пакет.</p>' : '') +
        '<input name="name" autocomplete="name" placeholder="Имя и фамилия" value="' + esc(me.name || '') + '" style="' + inp + '">' +
        '<input name="contact" autocomplete="tel" placeholder="Телефон или ник в Telegram" value="' + esc(me.contact || '') + '" style="' + inp + '">' +
        '<p data-err style="display:none;font-size:13.5px;color:#D92D2D;margin:0 0 8px"></p>' +
        '<button type="submit" style="display:block;width:100%;text-align:center;font-weight:700;font-size:15px;padding:14px;border-radius:14px;background:#2440D9;color:#fff;border:none;cursor:pointer;font-family:Manrope,sans-serif;margin-top:6px">Перейти к оплате</button>' +
        '<p style="font-size:12.5px;line-height:1.5;color:#8C90AC;margin:12px 0 0">Нажимая кнопку, вы соглашаетесь с <a href="/policy.html" target="_blank" rel="noopener" style="color:#2440D9">политикой конфиденциальности</a> и даёте <a href="/consent.html" target="_blank" rel="noopener" style="color:#2440D9">согласие на обработку персональных данных</a>.</p>' +
      '</form>';
    document.body.appendChild(wrap);
    var form = wrap.querySelector('form'), err = wrap.querySelector('[data-err]');
    function close() { open = false; wrap.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
    wrap.querySelector('[data-x]').addEventListener('click', close);
    var first = form.elements.name.value ? form.elements.contact : form.elements.name;
    if (!first.value) first.focus();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim(), contact = form.elements.contact.value.trim();
      var digits = contact.replace(/\D/g, '');
      var okContact = digits.length >= 10 || /^@?[a-zA-Z][\w]{3,}$/.test(contact);
      if (name.length < 2) { err.textContent = 'Напиши, пожалуйста, имя.'; err.style.display = 'block'; form.elements.name.focus(); return; }
      if (!okContact) { err.textContent = 'Нужен телефон с кодом страны или ник в Telegram.'; err.style.display = 'block'; form.elements.contact.focus(); return; }
      try { localStorage.setItem('chill_payer', JSON.stringify({ name: name, contact: contact })); } catch (x) {}
      var u = utm();
      var text = '💳 Переходит к оплате с сайта\n👤 Имя: ' + name + '\n📞 Контакт: ' + contact +
        '\n📦 ' + pack[0] + (pack[1] ? ' · ' + pack[1] : '') + ' (' + service + ')' +
        (pack[2] ? '\n🎄 Новогодняя скидка: проверьте, что ученик новый и это его первый пакет.' : '') +
        '\nЕсли следом придёт оплата на эту сумму, она от этого человека.' + (u ? '\n' + u : '');
      try {
        fetch(LEAD_URL, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: text, src: 'Оплата с сайта', name: name, phone: digits.length >= 10 ? contact : '' }) }).catch(function () {});
      } catch (x) {}
      try { gtag('event', 'pay_contact_sent', { plan: pack[0], service: service }); } catch (x) {}
      close();
      var w = null;
      try { w = window.open(url, '_blank'); } catch (x) {}
      if (w) { try { w.opener = null; } catch (x) {} } else location.href = url;
    });
  }

  // Любая ссылка на оплату на странице сначала открывает окно с вопросом
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !PAY_RE.test(a.href)) return;
    e.preventDefault();
    ask(a.href);
  }, true);

  // Для автоперехода по таймеру (оплата в долларах)
  window.chillPay = ask;
})();
