/* Новогодняя скидка 20%: новым ученикам, только на первый пакет. Одно место для главной, pay.html и gift/.
   Выключить: on: false. Дата окончания: until: '2027-01-10' (этот день ещё со скидкой, по Москве), пусто = пока не выключим.
   У сертификатов цену назначает сервер (таблица packs, столбцы promo_*): менять вместе с этим файлом. */
(function () {
  var TT = 'https://c.tiptoppay.kz/payments/';
  var P = {
    on: true,
    until: '2027-01-10',
    packs: {
      KZT: { 4: { price: '44 000 ₸', url: TT + 'ea871750ed0c4afea7d2e93d452f4296' }, 8: { price: '80 000 ₸', url: TT + '52077f018c95474d860e9076d3b62f4b' }, 12: { price: '104 000 ₸', url: TT + '914dc2dac67a469696f1c3c58a9a3179' } },
      // доллары списываются в тенге по тем же ссылкам
      USD: { 4: { price: '100 $', url: TT + 'ea871750ed0c4afea7d2e93d452f4296' }, 8: { price: '180 $', url: TT + '52077f018c95474d860e9076d3b62f4b' }, 12: { price: '232 $', url: TT + '914dc2dac67a469696f1c3c58a9a3179' } },
      RUB: {
      4: { price: '8 000 ₽', url: 'https://auth.robokassa.ru/merchant/Invoice/NnNnCxt8jk-vP7BIQIRztQ' },
      8: { price: '14 800 ₽', url: 'https://auth.robokassa.ru/merchant/Invoice/JO9Wz7eSt0mSXLdG8_LhBA' },
      12: { price: '19 200 ₽', url: 'https://auth.robokassa.ru/merchant/Invoice/QmJO6mvGM0uxe7JlAeFVig' } } },
    gifts: { KZT: { 4: '44 000 ₸', 8: '80 000 ₸', 12: '104 000 ₸' }, USD: { 4: '100 $', 8: '180 $', 12: '232 $' }, RUB: { 4: '8 000 ₽', 8: '14 800 ₽', 12: '19 200 ₽' } }
  };
  P.active = P.on && (!P.until || Date.now() < Date.parse(P.until + 'T23:59:59+03:00'));
  P.pack = function (n, cur) { return (P.active && P.packs[cur] && P.packs[cur][n]) || null; };
  P.gift = function (n, cur) { return (P.active && P.gifts[cur] && P.gifts[cur][n]) || null; };
  // «до 10 января» для текстов на страницах
  P.till = P.until ? ' до ' + new Date(P.until + 'T12:00:00').toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }).replace(' ', '\u00a0') : '';
  window.PROMO = P;
})();
