// Сертификат картинкой. Общий код страницы gift и ручной страницы gift/make.
// ---------- сцена билета: 1600×1000, слева 74% кот и снег, справа белый корешок ----------
const SCENE = { santa: ['#F0434F', '#B30F1B'], lights: ['#3F59DC', '#111A58'], globe: ['#EAF5FF', '#A9CFF0'], bus: ['#FFE391', '#FFB41F'] };
const CUT = 1210; // где начинается корешок
const svgUrl = t => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000">${t}</svg>`);
function sceneBack(d) {
  const [a, b] = SCENE[d] || SCENE.santa, pale = d === 'globe' || d === 'bus', snow = '#fff', cord = d === 'lights' ? '#6E84EC' : '#1B2450';
  // снежинки стоят на своих местах: у одного дизайна картинка всегда одинаковая
  const dots = [[46, 440, 6], [150, 872, 7], [300, 158, 5], [520, 150, 7], [930, 190, 6], [1010, 290, 7], [1150, 200, 5], [1165, 440, 7], [1150, 620, 5], [40, 690, 5], [470, 880, 6], [980, 150, 4], [330, 845, 4], [880, 250, 4]];
  const flake = (x, y, r, o) => { let p = ''; for (let k = 0; k < 6; k++) p += `<g transform="rotate(${k * 60})"><path d="M0 0V${-r}M0 ${-r * .62}l${r * .24} ${-r * .22}M0 ${-r * .62}l${-r * .24} ${-r * .22}"/></g>`; return `<g transform="translate(${x} ${y}) rotate(12)" opacity="${o}" fill="none" stroke="${snow}" stroke-width="${r > 30 ? 5 : 4}" stroke-linecap="round">${p}</g>`; };
  const C = ['#FF6B5E', '#FFD45E', '#6FD3FF', '#7BE39B', '#FFA24D']; let wire = 'M-30 26', bulbs = '';
  for (let i = 0; i < 4; i++) { const x = -30 + i * 320; wire += `Q${x + 160} 128 ${x + 320} 26`; for (let k = 1; k < 6; k++) { const t = k / 6, y = 26 + 2 * t * (1 - t) * 102, c = C[(i * 5 + k) % 5], bx = x + t * 320; bulbs += `<circle cx="${bx}" cy="${y + 22}" r="30" fill="${c}" opacity="${pale ? .2 : .17}"/><path d="M${bx} ${y + 2}v10" stroke="${cord}" stroke-width="9" stroke-linecap="round"/><ellipse cx="${bx}" cy="${y + 27}" rx="11.5" ry="16.5" fill="${c}"/><ellipse cx="${bx - 3.5}" cy="${y + 21}" rx="3" ry="5" fill="#fff" opacity=".75"/>`; } }
  return svgUrl(`<defs><radialGradient id="g" gradientUnits="userSpaceOnUse" cx="880" cy="560" r="980"><stop offset="0" stop-color="${a}"/><stop offset=".8" stop-color="${b}"/></radialGradient></defs><rect width="1280" height="1000" fill="url(#g)"/>${dots.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${snow}" opacity="${pale ? .95 : .62}"/>`).join('')}${flake(1100, 340, 40, pale ? .95 : .5)}${flake(890, 400, 26, pale ? .9 : .42)}<path d="${wire}" fill="none" stroke="${cord}" stroke-width="5"/>${bulbs}`);
}
function sceneFront() {
  let edge = `M${CUT} 0`; for (let y = 0; y < 1000; y += 50) edge += `a25 25 0 0 0 0 50`; edge += 'H1600V0Z';
  return svgUrl(`<path d="M0 952C150 905 300 900 440 930S700 880 860 902 1090 925 1260 890V1000H0Z" fill="#DCE8FA"/><path d="M0 978C130 936 290 940 430 958S690 914 850 934 1080 958 1260 918V1000H0Z" fill="#fff"/><path d="${edge}" fill="#fff"/><path d="M${CUT + 26} 34V966" stroke="#CDD4EC" stroke-width="4" stroke-dasharray="4 16" stroke-linecap="round"/>`);
}
// ---------- посадочный талон: своя вёрстка, без снега и гирлянды, поэтому подходит на любое время года ----------
const PLANE = 'M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.500-1 3.500 1v-1.500L13 19v-5.500z';
const passBack = () => svgUrl(`<defs><linearGradient id="s" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="#2F50E6"/><stop offset="1" stop-color="#2136BE"/></linearGradient><clipPath id="m"><path d="M64 0H1136a34 34 0 0 0 68 0H1536a64 64 0 0 1 64 64V936a64 64 0 0 1-64 64H1204a34 34 0 0 0-68 0H64a64 64 0 0 1-64-64V64a64 64 0 0 1 64-64z"/></clipPath></defs><g clip-path="url(#m)"><path fill="#fff" d="M0 0h1600v1000H0z"/><path fill="#FF7A1A" d="M0 0h1170v150H0z"/><path fill="#D3DCFB" d="M0 850h1170v150H0z"/><path fill="url(#s)" d="M1170 0h430v1000h-430z"/><rect x="1210" y="193" width="350" height="350" rx="36" fill="#fff"/><path d="M1170 56V944" stroke="#fff" stroke-width="6" stroke-dasharray=".1 12" stroke-linecap="round"/><path d="M340 292Q419 218 498 292" stroke="#FF7A1A" stroke-width="5" stroke-dasharray=".1 13" stroke-linecap="round" fill="none"/><g transform="translate(419 254) rotate(90) scale(2.1) translate(-12 -12)"><path fill="#FF7A1A" d="${PLANE}"/></g></g>`);
function passMain(g, mk) {
  const main = mk('div', 'mn'), field = (k, v) => { const e = mk('div', ''); e.append(mk('small', '', k), mk('b', '', v || '\u00a0')); return e; };
  const f = mk('div', 'pf'), n = mk('div', 'pn'), w = mk('span', '');
  w.append(mk('i', '', g.n === 4 ? 'урока' : 'уроков'), mk('i', '', 'английского')); n.append(mk('b', '', String(g.n)), w);
  const t = mk('div', 'pt'); t.append(mk('i', '', 'Посадочный'), mk('i', '', 'талон'));
  f.append(field('Кому', g.to), field('От кого', g.from), field('Место', 'у окна'), field('Посадка', 'в любой день'));
  main.append(t, n, mk('b', 'c1', 'ЭЭЭ'), mk('b', 'c2', 'YES'), mk('b', 'w1', 'Стесняюсь'), mk('b', 'w2', 'Говорю'), f);
  const m = mk('div', 'pm'); m.append(mk('span', '', g.msg || '')); main.append(m);
  return main;
}
// Собирает билет внутри элемента. g: {d, n, to, from, msg, no, till, qr}; без номера это образец до оплаты.
function drawCert(el, g) {
  const mk = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (text != null) e.textContent = text; return e; };
  const img = (cls, src) => { const e = mk('img', cls); e.alt = ''; if (src) e.src = src; return e; };
  const main = mk('div', 'mn'), big = mk('div', 'big'), word = mk('span', ''), stub = mk('div', 'stub'), tip = mk('div', 'tip');
  word.append(mk('i', '', g.n === 4 ? 'урока' : 'уроков'), mk('i', '', 'английского'));
  big.dataset.n = g.n; big.append(mk('b', '', String(g.n)), word); main.append(big);
  if (g.msg) main.append(mk('div', 'msg', g.msg));
  const who = [g.to, g.from ? 'от ' + g.from : ''].filter(Boolean).join(' '); if (who) main.append(mk('div', 'who', who));
  stub.append(img('lg', '../img/logo.png'), mk('div', 'kind', 'Подарочный сертификат'), mk('div', 'no', g.no ? '№ ' + g.no : '№ ••••••'));
  const qrImg = img('qr', g.no ? g.qr : 'box-closed.webp'); if (qrImg.getAttribute('src')) stub.append(qrImg);
  if (g.no) { tip.append(document.createTextNode(g.qr ? 'Наведи камеру или назови номер в Telegram' : 'Чтобы начать, назови номер в Telegram'), mk('b', '', '@chilleducation')); stub.append(tip, mk('div', 'till', 'до ' + g.till)); }
  else { tip.textContent = 'Номер и QR-код появятся после оплаты'; stub.append(tip, mk('div', 'till', 'Действует 12 месяцев')); }
  const pass = g.d === 'pass', body = pass ? passMain(g, mk) : main;
  el.dataset.d = g.d; el.classList.toggle('got', !!g.no);
  // пока человек печатает, меняем только текст: картинки не мигают
  const key = [g.d, g.no || '', g.qr ? 1 : 0].join();
  if (el.dataset.key === key) { el.querySelector('.mn').replaceWith(body); fitText(el); return; }
  el.dataset.key = key;
  if (pass) el.replaceChildren(img('sb', passBack()), img('art', 'pass.webp'), img('pl', 'logo-white.webp'), body, stub);
  else el.replaceChildren(img('sb', sceneBack(g.d)), img('art', g.d === 'santa' ? 'head.webp' : g.d + '.webp'), img('paw', 'paw.webp'), img('sf', sceneFront()), main, stub);
  fitText(el); document.fonts.ready.then(() => fitText(el));
}
// длинные имена и поздравления: берём самый крупный размер, при котором текст не доходит до снега
function fitText(el) {
  const m = el.querySelector('.mn'), r = el.getBoundingClientRect(); if (!m || !r.width) return;
  if (el.dataset.d === 'pass') {   // имена не заходят на строку поздравления, поздравление остаётся в своей строке
    el.classList.remove('brk');
    const f = m.querySelector('.pf'), t = m.querySelector('.pm span');
    for (const c of ['', 'long', 'xl']) { el.classList.remove('long', 'xl'); if (c) el.classList.add(c); if ([...f.querySelectorAll('b')].every(b => b.scrollWidth <= b.clientWidth + 1) && f.getBoundingClientRect().bottom - r.top <= r.width * .522 && t.getBoundingClientRect().height <= r.width * .084) return; }
    el.classList.add('brk'); return;   // слово длиннее колонки: переносим по буквам
  }
  for (const c of ['', 'long', 'xl']) { el.classList.remove('long', 'xl'); if (c) el.classList.add(c); if (m.getBoundingClientRect().bottom - r.top <= r.width * .555) return; }
}

// ---------- картинка 1600×1000: повторяем вёрстку билета на холсте ----------
async function picture(card0) {
  await document.fonts.ready;
  const W = 1600, H = 1000, box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:-4000px;top:0;width:1600px';
  box.append(card0.cloneNode(true)); document.body.append(box);
  try {
    const card = box.firstChild, o = card.getBoundingClientRect(), cv = document.createElement('canvas'), g = cv.getContext('2d');
    cv.width = W; cv.height = H; card.style.borderRadius = '0'; card.classList.remove('swap');
    const imgs = [...card.querySelectorAll('img')].filter(i => i.getAttribute('src') && getComputedStyle(i).display !== 'none');
    await Promise.all(imgs.map(i => i.decode()));
    for (const im of imgs) {
      const r = im.getBoundingClientRect(), p = parseFloat(getComputedStyle(im).paddingLeft) || 0, bw = r.width - p * 2, bh = r.height - p * 2, k = Math.min(bw / im.naturalWidth, bh / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
      g.drawImage(im, r.left - o.left + (r.width - w) / 2, r.top - o.top + (r.height - h) / 2, w, h);
    }
    const tw = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) {
      const t = tw.currentNode, s = t.data; if (!s.trim()) continue;
      const cs = getComputedStyle(t.parentElement);
      g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; g.fillStyle = cs.color; g.textBaseline = 'alphabetic';
      if ('letterSpacing' in g) g.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
      const up = g.measureText('Н').fontBoundingBoxAscent, rg = document.createRange();
      let line = '', lx = 0, ly = null;
      const put = () => { const q = line.trimEnd(); if (q) g.fillText(q, lx - o.left, ly - o.top + up); };
      for (let i = 0; i < s.length; i++) {
        rg.setStart(t, i); rg.setEnd(t, i + 1); const r = rg.getClientRects()[0]; if (!r) { line += s[i]; continue; }
        if (ly === null || Math.abs(r.top - ly) > 4) { if (ly !== null) put(); line = ''; lx = r.left; ly = r.top; }
        line += s[i];
      }
      put();
    }
    return await new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error('blob')), 'image/png'));
  } finally { box.remove(); }
}

// Отдаём картинку: на телефоне открываем «Поделиться», на компьютере сохраняем в загрузки. Возвращает текст для человека.
async function savePicture(card, name) {
  const f = new File([await picture(card)], name + '.png', { type: 'image/png' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) {
    try { await navigator.share({ files: [f] }); return 'Готово.'; } catch (e) { if (e.name === 'AbortError') return ''; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  return 'Картинка сохранена в загрузки.';
}
