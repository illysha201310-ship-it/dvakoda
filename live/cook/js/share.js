/* Рецепт картинкой: рисуем карточку на canvas и копируем её в буфер */
(function () {
  const W = 1080, PAD = 76, INK = '#45464a', SOFT = '#6b6c70', PAPER = '#fdfdfb';

  function drawIcon(c, id, x, y, size) {
    const svg = new DOMParser().parseFromString(WTC.icon(id).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '), 'image/svg+xml').documentElement;
    c.save(); c.translate(x, y); c.scale(size / 64, size / 64); c.lineCap = c.lineJoin = 'round';
    for (const n of svg.children) {
      const g = k => +n.getAttribute(k), cls = n.getAttribute('class');
      let p;
      if (n.tagName === 'ellipse') { p = new Path2D(); p.ellipse(g('cx'), g('cy'), g('rx'), g('ry'), 0, 0, Math.PI * 2); } else p = new Path2D(n.getAttribute('d'));
      if (cls === 'i-paper') { c.fillStyle = PAPER; c.fill(p); continue; }
      c.strokeStyle = cls === 'i-ink' ? INK : (n.getAttribute('style') || '').replace('--c:', '');
      c.lineWidth = g('stroke-width'); c.stroke(p);
    }
    c.restore();
  }
  function lines(c, text, width) {
    const out = []; let line = '';
    for (const w of text.split(' ')) {
      if (line && c.measureText(line + ' ' + w).width > width) { out.push(line); line = w; } else line = line ? line + ' ' + w : w;
    }
    return [...out, line];
  }

  // items: [{ id, name, qty }]
  async function render(r, items) {
    const sample = r.name + r.steps.join('') + 'What to cook';
    await Promise.all([document.fonts.load('700 80px Caveat', sample), document.fonts.load('36px Neucha', sample)]);
    const cv = document.createElement('canvas'), c = cv.getContext('2d');
    // первый проход считает высоту, второй рисует
    const pass = paint => {
      let y = PAD + 66;
      const text = (font, color, str, x, width, lh) => {
        c.font = font; c.fillStyle = color;
        for (const l of lines(c, str, width)) { if (paint) c.fillText(l, x, y); y += lh; }
      };
      text('700 84px Caveat', INK, r.name, PAD, W - PAD * 2, 80);
      y -= 14;
      if (r.trend) { text('34px Neucha', SOFT, r.trend, PAD, W - PAD * 2, 42); y += 6; }
      text('34px Neucha', SOFT, `${r.time} мин, порций: ${r.serves}`, PAD, W - PAD * 2, 42);
      y += 10;
      const colW = (W - PAD * 2) / 2;
      for (let i = 0; i < items.length; i += 2) {
        let h = 0; const top = y;
        items.slice(i, i + 2).forEach((it, k) => {
          const x = PAD + k * colW; y = top + 34;
          if (paint) drawIcon(c, it.id, x, top, 78);
          text('38px Neucha', INK, it.name, x + 98, colW - 120, 38);
          text('31px Neucha', SOFT, it.qty, x + 98, colW - 120, 34);
          h = Math.max(h, y - top - 10, 92);
        });
        y = top + h + 14;
      }
      y += 34;
      if (r.basics.length) { text('34px Neucha', SOFT, 'И как всегда: ' + r.basics.join(', ') + '.', PAD, W - PAD * 2, 42); }
      y += 26;
      r.steps.forEach((s, i) => {
        c.font = '700 50px Caveat'; c.fillStyle = INK; if (paint) c.fillText(i + 1, PAD, y + 2);
        text('38px Neucha', INK, s, PAD + 52, W - PAD * 2 - 52, 47); y += 14;
      });
      y += 34;
      if (paint) { c.font = '700 44px Caveat'; c.fillStyle = SOFT; c.textAlign = 'center'; c.fillText('What to cook?', W / 2, y); c.textAlign = 'left'; }
      return y + PAD - 14;
    };
    const H = Math.ceil(pass(false));
    cv.width = W; cv.height = H;
    c.fillStyle = PAPER; c.fillRect(0, 0, W, H);
    c.strokeStyle = INK; c.lineCap = 'round';
    for (const q of WTC.gen.toPaths(WTC.gen.path(`M56 28 H${W - 56} Q${W - 28} 28 ${W - 28} 56 V${H - 56} Q${W - 28} ${H - 28} ${W - 56} ${H - 28} H56 Q28 ${H - 28} 28 ${H - 56} V56 Q28 28 56 28 Z`, { roughness: 1.8, strokeWidth: 3, stroke: INK, seed: 7 }))) {
      c.lineWidth = q.strokeWidth; c.stroke(new Path2D(q.d));
    }
    pass(true);
    return new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error('canvas')), 'image/png'));
  }

  WTC.share = async function (r, items) {
    const made = render(r, items), file = r.name.replace(/[^\p{L}\p{N} -]/gu, '').trim() + '.png';
    const touch = matchMedia('(pointer: coarse)').matches;
    if (!touch && navigator.clipboard?.write && window.ClipboardItem) {
      try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': made })]); return 'Картинка скопирована, вставь её в чат'; } catch { /* ниже запасной путь */ }
    }
    const blob = await made, f = new File([blob], file, { type: 'image/png' });
    if (touch && navigator.canShare?.({ files: [f] })) {
      try { await navigator.share({ files: [f] }); return ''; } catch (e) { if (e.name === 'AbortError') return ''; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    return 'Скопировать не вышло, картинка сохранена в загрузки';
  };
})();
