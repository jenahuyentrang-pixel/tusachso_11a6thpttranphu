(function () {
  const KEY = "tusachso_11a6_lang";
  const CARDS = [
    {
      cat: "heritage",
      badge: "01",
      vi: { t: "Di sản", d: "Video Đền Xã Tắc & postcard số Móng Cái 2.", cta: "Mở di sản" },
      en: { t: "Heritage", d: "Xa Tac Temple video & Mong Cai 2 postcard.", cta: "Open heritage" },
      zh: { t: "文化遗产", d: "社稷庙短片与芒街2区数字明信片。", cta: "查看遗产" },
      ko: { t: "문화유산", d: "사직묘 영상 및 몽까이 2 엽서.", cta: "바로가기" }
    },
    {
      cat: "resources",
      badge: "02",
      vi: { t: "Học liệu số", d: "3 Reels Quảng Ninh & mô phỏng nặn gốm.", cta: "Xem học liệu" },
      en: { t: "Digital Resources", d: "3 Quang Ninh reels & pottery simulator.", cta: "View resources" },
      zh: { t: "数字资源", d: "广宁3条短视频与捏陶互动。", cta: "查看资源" },
      ko: { t: "디지털 자료", d: "꽝닌 릴스 3편 & 도자기 체험.", cta: "자료 보기" }
    },
    {
      cat: "ebook",
      badge: "03",
      vi: { t: "E-book & QR", d: "Tranh vẽ, 2 giới thiệu, 4 review & kệ sách.", cta: "Mở E-book & QR" },
      en: { t: "E-book & QR", d: "Artwork, 2 intros, 4 reviews & shelf.", cta: "Open E-book & QR" },
      zh: { t: "电子书与二维码", d: "画作、2篇荐书、4篇书评与书架。", cta: "打开二维码" },
      ko: { t: "전자책 & QR", d: "그림, 추천 2편, 리뷰 4편 & 서재.", cta: "열기" }
    }
  ];

  const lang = () => localStorage.getItem(KEY) || "vi";
  const anchor = () =>
    document.querySelector(".hero-divider, .hero__divider, main, .hero, .hero-lunaveres") || document.body;

  function fallbackHeaderClick(cat) {
    const map = {
      heritage: ["di sản", "heritage", "文化遗产", "문화유산"],
      resources: ["học liệu", "resources", "数字资源", "디지털"],
      ebook: ["e-book", "qr", "电子书", "전자책"]
    };
    const keys = map[cat] || [];
    const nodes = document.querySelectorAll("header a, header button, nav a, nav button");
    for (const el of nodes) {
      const txt = (el.textContent || "").toLowerCase();
      if (keys.some((k) => txt.includes(k))) {
        el.click();
        return true;
      }
    }
    return false;
  }

  function openCat(cat) {
    if (window.A6Features && typeof window.A6Features.open === "function") {
      window.A6Features.open(cat);
      return;
    }
    const panel = document.getElementById("a6-features-panel");
    if (panel) {
      panel.style.display = "block";
      panel.dataset.activeTab = cat;
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    fallbackHeaderClick(cat);
  }

  function paint() {
    const wrap = document.getElementById("a6-quick-tiles");
    if (!wrap) return;
    const l = lang();
    wrap.innerHTML =
      '<div class="a6-quick-grid">' +
      CARDS.map((c) => {
        const item = c[l] || c.vi;
        return (
          `<button type="button" class="a6-tile" data-quick-cat="${c.cat}">` +
          `<span class="a6-tile-badge">${c.badge}</span>` +
          `<strong class="a6-tile-title">${item.t}</strong>` +
          `<span class="a6-tile-desc">${item.d}</span>` +
          `<span class="a6-tile-cta">${item.cta} →</span>` +
          `</button>`
        );
      }).join("") +
      "</div>";
  }

  function mount() {
    if (document.getElementById("a6-quick-tiles")) return;
    const a = anchor();
    if (!a) return;
    const wrap = document.createElement("section");
    wrap.id = "a6-quick-tiles";
    wrap.className = "a6-quick-wrap";
    a.insertAdjacentElement("afterend", wrap);
    paint();
    wrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-quick-cat]");
      if (btn) openCat(btn.dataset.quickCat);
    });
  }

  let last = lang();
  setInterval(() => {
    mount();
    const cur = lang();
    if (cur !== last) {
      last = cur;
      paint();
    }
  }, 300);
  window.addEventListener("load", mount);
})();