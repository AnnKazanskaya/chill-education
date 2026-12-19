/* Новогодняя скидка 20%: новым ученикам, только на первый пакет. Одно место для главной, pay.html и gift/.
   Выключить: on: false. Дата окончания: until: '2027-01-10' (этот день ещё со скидкой, по Москве), пусто = пока не выключим.
   У сертификатов цену назначает сервер (таблица packs, столбцы promo_*): менять вместе с этим файлом. */
(function () {
  var P = {
    on: true,
    until: '',
    packs: { RUB: {
      4: { price: '8 000 ₽', url: 'https://auth.robokassa.ru/merchant/Invoice/NnNnCxt8jk-vP7BIQIRztQ' },
      8: { price: '14 800 ₽', url: 'https://auth.robokassa.ru/merchant/Invoice/JO9Wz7eSt0mSXLdG8_LhBA' },
      12: { price: '19 200 ₽', url: 'https://auth.robokassa.ru/merchant/Invoice/QmJO6mvGM0uxe7JlAeFVig' } } },
    // включить, когда на сервере есть цены акции (updates-2026-12-19-promo.sql): RUB: { 4: '8 000 ₽', 8: '14 800 ₽', 12: '19 200 ₽' }
    gifts: {}
  };
  P.active = P.on && (!P.until || Date.now() < Date.parse(P.until + 'T23:59:59+03:00'));
  P.pack = function (n, cur) { return (P.active && P.packs[cur] && P.packs[cur][n]) || null; };
  P.gift = function (n, cur) { return (P.active && P.gifts[cur] && P.gifts[cur][n]) || null; };
  window.PROMO = P;
})();
