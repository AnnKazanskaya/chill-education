// Сертификат картинкой. Общий код страницы gift и ручной страницы gift/make.
// ---------- картинка 1600×1000: повторяем вёрстку карточки на холсте ----------
const BG = { santa: [.45, '#EF4150', '#C0121F', .62], lights: [.48, '#3C55D8', '#121B5C', .64], globe: [.48, '#F6FBFF', '#BBD9F4', .7], bus: [.52, '#FFE08A', '#FFBE2E', .68] };
async function picture(card0) {
  await document.fonts.ready;
  const W = 1600, H = 1000, box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:-4000px;top:0;width:1600px';
  box.append(card0.cloneNode(true)); document.body.append(box);
  try {
    const card = box.firstChild, o = card.getBoundingClientRect(), cv = document.createElement('canvas'), g = cv.getContext('2d');
    cv.width = W; cv.height = H;
    await Promise.all([...card.querySelectorAll('img')].filter(i => i.getAttribute('src')).map(i => i.decode()));
    const [cy, c1, c2, stop] = BG[card.dataset.d], x = W * .78, y = H * cy;
    const gr = g.createRadialGradient(x, y, 0, x, y, Math.hypot(Math.max(x, W - x), Math.max(y, H - y)));
    gr.addColorStop(0, c1); gr.addColorStop(stop, c2); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    const st = card.querySelector('.strip');
    if (st && st.offsetHeight) { const r = st.getBoundingClientRect(); g.fillStyle = getComputedStyle(st).backgroundColor; g.fillRect(r.left - o.left, r.top - o.top, r.width, r.height + 1); }
    for (const im of card.querySelectorAll('img')) {
      if (!im.naturalWidth) continue;
      const r = im.getBoundingClientRect(), k = Math.min(r.width / im.naturalWidth, r.height / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
      g.drawImage(im, r.left - o.left + (r.width - w) / 2, r.top - o.top + (r.height - h) / 2, w, h);
    }
    const tw = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) {
      const t = tw.currentNode, s = t.data; if (!s.trim()) continue;
      const el = t.parentElement, cs = getComputedStyle(el), clip = el.matches('.nm b') ? el.getBoundingClientRect().width : 0;
      g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; g.fillStyle = cs.color; g.textBaseline = 'alphabetic';
      g.globalAlpha = +cs.opacity * +getComputedStyle(el.parentElement).opacity;
      if ('letterSpacing' in g) g.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
      const up = g.measureText('Н').fontBoundingBoxAscent, rg = document.createRange();
      let line = '', lx = 0, ly = null;
      const put = () => { let q = line.trimEnd(); if (!q) return; if (clip && g.measureText(q).width > clip) { while (q && g.measureText(q + '…').width > clip) q = q.slice(0, -1); q += '…'; } g.fillText(q, lx - o.left, ly - o.top + up); };
      for (let i = 0; i < s.length; i++) {
        rg.setStart(t, i); rg.setEnd(t, i + 1); const r = rg.getClientRects()[0]; if (!r) { line += s[i]; continue; }
        if (ly === null || Math.abs(r.top - ly) > 4) { if (ly !== null) put(); line = ''; lx = r.left; ly = r.top; }
        line += s[i];
      }
      put();
    }
    g.globalAlpha = 1;
    for (const b of card.querySelectorAll('.nm b')) { const r = b.getBoundingClientRect(); g.fillStyle = getComputedStyle(b).borderBottomColor; g.fillRect(r.left - o.left, r.bottom - o.top - 2, r.width, 2); }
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
