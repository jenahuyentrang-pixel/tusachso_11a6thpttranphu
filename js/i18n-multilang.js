(function () {
  const STORAGE_KEY = 'tusachso_11a6_lang';

  const DICT = {
    zh: {
      'Tủ sách số 11A6': '11A6数字图书馆',
      'THPT TRẦN PHÚ': '陈富高中',
      'Trang chủ': '首页',
      'Di sản': '文化遗产',
      'Học liệu số': '数字资源',
      'E-book & QR': '电子书与二维码',
      'Tự hào di sản Quảng Ninh – Trường THPT Trần Phú (Móng Cái 2).': '自豪传承广宁文化遗产——陈富高中（芒街2区）。',
      'Tập thể lớp 11A6 THPT Trần Phú': '陈富高中11A6班集体',
      '11A6 • THPT Trần Phú': '11A6 • 陈富高中',
      'Góc thư viện Lunaveres A6K68': 'Lunaveres A6K68 图书角',
      'Lưu trữ video, infographic, học liệu số và mã QR của tập thể 11A6.': '收录11A6班的视频、信息图、数字资源与二维码。',
      'Khám phá tủ sách': '探索书库',
      'E-book & Mã QR': '电子书与二维码',
      'Bộ sưu tập': '馆藏系列',
      'Song ngữ': '多语言',
      'Chia sẻ nhanh': '快速分享',
      'Móng Cái 2 • Quảng Ninh': '芒街2区 • 广宁',
      'Di sản & Văn hóa': '遗产与文化',
      'Học liệu số 11A6': '11A6数字资源',
      '1. Di sản': '1. 文化遗产',
      '2. Học liệu số': '2. 数字资源',
      '3. E-book & QR': '3. 电子书与二维码'
    },
    ko: {
      'Tủ sách số 11A6': '11A6 디지털 도서관',
      'THPT TRẦN PHÚ': '쩐푸 고등학교',
      'Trang chủ': '홈',
      'Di sản': '문화유산',
      'Học liệu số': '디지털 자료',
      'E-book & QR': '전자책 & QR',
      'Tự hào di sản Quảng Ninh – Trường THPT Trần Phú (Móng Cái 2).': '꽝닌 문화유산을 자랑스럽게 잇는 쩐푸 고등학교(몽까이 2).',
      'Tập thể lớp 11A6 THPT Trần Phú': '쩐푸 고등학교 11A6반 단체',
      '11A6 • THPT Trần Phú': '11A6 • 쩐푸 고등학교',
      'Góc thư viện Lunaveres A6K68': 'Lunaveres A6K68 도서관 코너',
      'Lưu trữ video, infographic, học liệu số và mã QR của tập thể 11A6.': '11A6반의 영상, 인포그래픽, 디지털 자료 및 QR 코드를 보관합니다.',
      'Khám phá tủ sách': '도서관 둘러보기',
      'E-book & Mã QR': '전자책 & QR',
      'Bộ sưu tập': '컬렉션',
      'Song ngữ': '다국어',
      'Chia sẻ nhanh': '빠른 공유',
      'Móng Cái 2 • Quảng Ninh': '몽까이 2 • 꽝닌',
      'Di sản & Văn hóa': '유산 & 문화',
      'Học liệu số 11A6': '11A6 디지털 자료',
      '1. Di sản': '1. 문화유산',
      '2. Học liệu số': '2. 디지털 자료',
      '3. E-book & QR': '3. 전자책 & QR'
    }
  };

  function getLang() {
    return localStorage.getItem(STORAGE_KEY) || 'vi';
  }

  function applyLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang === 'ko' ? 'ko-KR' : lang;

    document.querySelectorAll('[data-vi], [data-en], [data-zh], [data-ko]').forEach((el) => {
      const attrVal = el.getAttribute('data-' + lang);
      if (attrVal) {
        el.textContent = attrVal;
        return;
      }
      if (lang === 'vi') {
        const vi = el.getAttribute('data-vi');
        if (vi) el.textContent = vi;
      } else if (lang === 'en') {
        const en = el.getAttribute('data-en');
        if (en) el.textContent = en;
      } else if (DICT[lang]) {
        const key = el.dataset.i18nOrigin || el.textContent.trim();
        el.dataset.i18nOrigin = key;
        if (DICT[lang][key]) el.textContent = DICT[lang][key];
      }
    });

    if (lang === 'zh' || lang === 'ko') {
      document.querySelectorAll('a, button, h1, h2, h3, h4, p, span, strong, div').forEach((el) => {
        if (el.closest('#lang-switcher-4') || el.children.length > 0) return;
        const origin = el.dataset.i18nOrigin || el.textContent.trim();
        el.dataset.i18nOrigin = origin;
        if (DICT[lang][origin]) el.textContent = DICT[lang][origin];
      });
    } else {
      document.querySelectorAll('[data-i18n-origin]').forEach((el) => {
        if (el.closest('#lang-switcher-4')) return;
        if (lang === 'vi' && el.getAttribute('data-vi')) return;
        if (lang === 'en' && el.getAttribute('data-en')) return;
        el.textContent = el.dataset.i18nOrigin;
      });
    }

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-btn') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function mountSwitcher() {
    const oldToggle = document.querySelector('.lang-toggle, .lang-switch, [data-lang-toggle], #lang-switcher-3');
    if (!oldToggle || document.getElementById('lang-switcher-4')) return;

    const wrap = document.createElement('div');
    wrap.id = 'lang-switcher-4';
    wrap.className = 'lang-switcher-4';
    wrap.innerHTML = [
      '<button type="button" data-lang-btn="vi">VI</button>',
      '<button type="button" data-lang-btn="en">EN</button>',
      '<button type="button" data-lang-btn="zh">中文</button>',
      '<button type="button" data-lang-btn="ko">한국어</button>'
    ].join('');

    oldToggle.replaceWith(wrap);
    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lang-btn]');
      if (!btn) return;
      applyLang(btn.getAttribute('data-lang-btn'));
    });

    applyLang(getLang());
  }

  const obs = new MutationObserver(() => {
    mountSwitcher();
    if (getLang() !== 'vi') applyLang(getLang());
  });

  window.addEventListener('DOMContentLoaded', () => {
    mountSwitcher();
    obs.observe(document.body, { childList: true, subtree: true });
  });
})();
(function () {
  function forceMount4Lang() {
    if (document.getElementById('lang-switcher-4')) return;
    const viBtn = Array.from(document.querySelectorAll('button, a, span')).find(
      (el) => el.children.length === 0 && el.textContent.trim().toUpperCase() === 'VI'
    );
    const host = viBtn ? (viBtn.closest('[class*="lang"], [class*="toggle"], [class*="switch"]') || viBtn.parentElement) : null;
    if (!host) return;

    const wrap = document.createElement('div');
    wrap.id = 'lang-switcher-4';
    wrap.className = 'lang-switcher-4';
    wrap.innerHTML = [
      '<button type="button" data-lang-btn="vi">VI</button>',
      '<button type="button" data-lang-btn="en">EN</button>',
      '<button type="button" data-lang-btn="zh">中文</button>',
      '<button type="button" data-lang-btn="ko">한국어</button>'
    ].join('');

    host.replaceWith(wrap);
    const saved = localStorage.getItem('tusachso_11a6_lang') || 'vi';
    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lang-btn]');
      if (!btn) return;
      const lang = btn.getAttribute('data-lang-btn');
      localStorage.setItem('tusachso_11a6_lang', lang);
      wrap.querySelectorAll('[data-lang-btn]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (typeof window.__applyLang11A6 === 'function') window.__applyLang11A6(lang);
      location.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
    });
    const cur = wrap.querySelector(`[data-lang-btn="${saved}"]`) || wrap.firstElementChild;
    cur.classList.add('is-active');
  }

  const obs = new MutationObserver(forceMount4Lang);
  window.addEventListener('DOMContentLoaded', () => {
    forceMount4Lang();
    obs.observe(document.body, { childList: true, subtree: true });
  });
  setTimeout(forceMount4Lang, 400);
})();