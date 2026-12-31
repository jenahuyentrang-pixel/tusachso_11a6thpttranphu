(function () {
  function cleanSticker(img) {
    if (!img || img.dataset.bgCleaned || !img.complete || !img.naturalWidth) return;
    try {
      const c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, c.width, c.height);
      const d = data.data;
      const w = c.width, h = c.height;
      const visited = new Uint8Array(w * h);
      const q = [];
      const isDark = (idx) => d[idx] < 45 && d[idx + 1] < 45 && d[idx + 2] < 45;
      for (let x = 0; x < w; x++) q.push(x, (h - 1) * w + x);
      for (let y = 0; y < h; y++) q.push(y * w, y * w + (w - 1));
      let head = 0;
      while (head < q.length) {
        const p = q[head++];
        if (visited[p]) continue;
        visited[p] = 1;
        const idx = p * 4;
        if (!isDark(idx)) continue;
        d[idx + 3] = 0;
        const x = p % w, y = (p / w) | 0;
        if (x > 0) q.push(p - 1);
        if (x < w - 1) q.push(p + 1);
        if (y > 0) q.push(p - w);
        if (y < h - 1) q.push(p + w);
      }
      ctx.putImageData(data, 0, 0);
      img.dataset.bgCleaned = '1';
      img.style.mixBlendMode = 'normal';
      img.src = c.toDataURL('image/png');
    } catch (e) {}
  }

  function scan() {
    const img = document.querySelector('.hero-sticker-img');
    if (!img) return;
    if (img.complete) cleanSticker(img);
    else img.addEventListener('load', () => cleanSticker(img), { once: true });
  }

  new MutationObserver(scan).observe(document.body || document.documentElement, {
    childList: true,
    subtree: true
  });
  window.addEventListener('DOMContentLoaded', scan);
  scan();
})();
