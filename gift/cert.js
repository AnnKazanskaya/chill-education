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
  el.dataset.d = g.d; el.classList.toggle('got', !!g.no);
  // пока человек печатает, меняем только текст: картинки не мигают
  const key = [g.d, g.no || '', g.qr ? 1 : 0].join();
  if (el.dataset.key === key) { el.querySelector('.mn').replaceWith(main); fitText(el); return; }
  el.dataset.key = key;
  el.replaceChildren(img('sb', sceneBack(g.d)), img('art', g.d === 'santa' ? 'head.webp' : g.d + '.webp'), img('paw', 'paw.webp'), img('sf', sceneFront()), main, stub);
  fitText(el); document.fonts.ready.then(() => fitText(el));
}
// длинные имена и поздравления: берём самый крупный размер, при котором текст не доходит до снега
function fitText(el) {
  const m = el.querySelector('.mn'), r = el.getBoundingClientRect(); if (!m || !r.width) return;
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
