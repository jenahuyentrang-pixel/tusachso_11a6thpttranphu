(function () {
  const KEY = 'tusachso_11a6_lang';
  const I18N = {
    en: {
      'Tủ sách số 11A6': '11A6 Digital Library',
      'THPT TRẦN PHÚ': 'TRAN PHU HIGH SCHOOL',
      'Trang chủ': 'Home',
      'Di sản': 'Heritage',
      'Học liệu số': 'Digital Resources',
      'E-book & QR': 'E-book & QR',
      'Tự hào di sản Quảng Ninh – Trường THPT Trần Phú (Móng Cái 2).': 'Quang Ninh Heritage – Tran Phu High School (Mong Cai 2).',
      'Tập thể lớp 11A6 THPT Trần Phú': 'Class 11A6, Tran Phu High School',
      '11A6 • THPT Trần Phú': '11A6 • Tran Phu High School',
      'Góc thư viện Lunaveres A6K68': 'Lunaveres A6K68 Library Corner'
    },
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
      'Góc thư viện Lunaveres A6K68': 'Lunaveres A6K68 图书角'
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
      'Góc thư viện Lunaveres A6K68': 'Lunaveres A6K68 도서관 코너'
    }
  };

  function translate(lang) {
    localStorage.setItem(KEY, lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang === 'ko' ? 'ko-KR' : lang;
    document.querySelectorAll('a, button, h1, h2, h3, h4, p, span, strong, div').forEach((el) => {
      if (el.closest('#lang-switcher-4') || el.children.length > 0) return;
      if (!el.dataset.origText) el.dataset.origText = el.textContent.trim();
      const orig = el.dataset.origText;
      if (lang === 'vi') {
        el.textContent = orig;
      } else if (I18N[lang] && I18N[lang][orig]) {
        el.textContent = I18N[lang][orig];
      }
    });
    document.querySelectorAll('#lang-switcher-4 [data-lang]').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-lang') === lang);
    });
  }

  function findLangContainer() {
    const candidates = [...document.querySelectorAll('header div, header nav, nav div, div')];
    for (const el of candidates) {
      if (el.id === 'lang-switcher-4') continue;
      const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (txt === 'VI EN' || txt === 'VI | EN') return el;
    }
    const vi = [...document.querySelectorAll('button, a, span')].find(
      (el) => el.children.length === 0 && /^(vi|en)$/i.test(el.textContent.trim())
    );
    return vi ? vi.parentElement : null;
  }

  function mount() {
    if (document.getElementById('lang-switcher-4')) return;
    const target = findLangContainer();
    if (!target) return;
    const wrap = document.createElement('div');
    wrap.id = 'lang-switcher-4';
    wrap.className = 'lang-switcher-4';
    wrap.innerHTML =
      '<button type="button" data-lang="vi">VI</button>' +
      '<button type="button" data-lang="en">EN</button>' +
      '<button type="button" data-lang="zh">中文</button>' +
      '<button type="button" data-lang="ko">한국어</button>';
    target.replaceWith(wrap);
    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lang]');
      if (btn) translate(btn.getAttribute('data-lang'));
    });
    translate(localStorage.getItem(KEY) || 'vi');
  }

  const iv = setInterval(mount, 250);
  setTimeout(() => clearInterval(iv), 12000);
  window.addEventListener('load', mount);
})();