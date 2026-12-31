(function () {
  const KEY = "tusachso_11a6_lang";
  const L = () => localStorage.getItem(KEY) || "vi";

  const T = {
    vi: {
      search: "Tìm video, postcard, reels, sách...",
      cats: { all: "Tất cả", heritage: "Di sản", resources: "Học liệu số", ebook: "E-book & QR", shelf: "Kệ sách" },
      open: "Xem / Mở", copy: "Copy link", copied: "Đã copy", qr: "Mã QR", game: "Chơi nặn gốm", read: "Đọc online",
      prev: "Trang trước", next: "Trang sau",
      potteryTitle: "Mô phỏng nặn gốm làng nghề Quảng Ninh",
      potteryHint: "Kéo chuột hoặc chạm để tạo dáng bình gốm, chọn men rồi bấm Nung gốm.",
      glaze: "Men gốm", firing: "Nung gốm", reset: "Làm lại", fired: "Đã nung xong — sản phẩm 11A6!"
    },
    en: {
      search: "Search videos, postcards, reels, books...",
      cats: { all: "All", heritage: "Heritage", resources: "Resources", ebook: "E-book & QR", shelf: "Book Shelf" },
      open: "Open", copy: "Copy link", copied: "Copied", qr: "QR Code", game: "Pottery Sim", read: "Read online",
      prev: "Prev", next: "Next",
      potteryTitle: "Quang Ninh Pottery Craft Simulator",
      potteryHint: "Drag to shape the vase, pick a glaze, and click Fire Kiln.",
      glaze: "Glaze", firing: "Fire Kiln", reset: "Reset", fired: "Kiln complete — 11A6 edition!"
    },
    zh: {
      search: "搜索视频、明信片、短视频、书籍...",
      cats: { all: "全部", heritage: "文化遗产", resources: "数字资源", ebook: "电子书与二维码", shelf: "在线书架" },
      open: "打开", copy: "复制链接", copied: "已复制", qr: "二维码", game: "玩捏陶", read: "在线阅读",
      prev: "上一页", next: "下一页",
      potteryTitle: "广宁制陶工艺互动模拟",
      potteryHint: "拖动塑形陶罐，选择釉色后点击烧制。",
      glaze: "釉色", firing: "烧制", reset: "重来", fired: "烧制完成——11A6作品！"
    },
    ko: {
      search: "영상, 엽서, 릴스, 도서 검색...",
      cats: { all: "전체", heritage: "문화유산", resources: "디지털 자료", ebook: "전자책 & QR", shelf: "온라인 서재" },
      open: "열기", copy: "링크 복사", copied: "복사됨", qr: "QR 코드", game: "도자기 체험", read: "바로 읽기",
      prev: "이전", next: "다음",
      potteryTitle: "꽝닌 도자기 공예 시뮬레이터",
      potteryHint: "드래그해 항아리 모양을 만들고 유약을 고른 뒤 가마에 구워보세요.",
      glaze: "유약", firing: "굽기", reset: "초기화", fired: "가마 완성 — 11A6 에디션!"
    }
  };

  const ITEMS = [
    { id: "xa-tac-vid", cat: "heritage", badge: "Video • 3:37", kind: "video", url: "assets/den-xa-tac.mp4",
      vi: { t: "Đền Xã Tắc (Video tư liệu)", d: "Phim ngắn song ngữ giới thiệu di tích lịch sử – văn hóa phường Móng Cái 2." },
      en: { t: "Xa Tac Temple (Bilingual Video)", d: "Short documentary on the heritage site in Mong Cai 2 Ward." },
      zh: { t: "社稷庙（双语纪录短片）", d: "介绍芒街2区历史文化遗址的短片。" },
      ko: { t: "사직묘 (이중언어 영상)", d: "몽까이 2동 역사문화 유적 소개 단편 영상." } },
    { id: "postcard-mc2", cat: "heritage", badge: "Postcard số", kind: "card", url: "assets/goc-thu-vien.png",
      vi: { t: "Postcard số Móng Cái 2", d: "Bưu thiếp số lưu giữ nét đẹp địa phương & thông điệp bảo tồn di sản." },
      en: { t: "Mong Cai 2 Digital Postcard", d: "Digital postcard highlighting local identity and heritage conservation." },
      zh: { t: "芒街2区数字明信片", d: "展现地方风貌与遗产保护理念的数字明信片。" },
      ko: { t: "몽까이 2 디지털 엽서", d: "지역 정체성과 유산 보존 메시지를 담은 엽서." } },
    { id: "reel-gom", cat: "resources", badge: "Reels • Làng nghề", kind: "pottery", url: "#pottery-sim",
      vi: { t: "Reel 1: Làng nghề gốm Quảng Ninh", d: "Video ngắn làng gốm truyền thống + trải nghiệm nặn gốm tương tác." },
      en: { t: "Reel 1: Quang Ninh Pottery Craft", d: "Short reel on traditional pottery + interactive wheel simulator." },
      zh: { t: "短视频1：广宁制陶村", d: "传统制陶短视频 + 互动拉坯体验。" },
      ko: { t: "릴스 1: 꽝닌 도자기 마을", d: "전통 도자기 릴스 + 물레 체험 시뮬레이터." } },
    { id: "reel-danh-lam", cat: "resources", badge: "Reels • Danh lam", kind: "video", url: "#danh-lam-qn",
      vi: { t: "Reel 2: Danh lam thắng cảnh Quảng Ninh", d: "Thước phim ngắn song ngữ về kỳ quan thiên nhiên & bờ biển Đông Bắc." },
      en: { t: "Reel 2: Quang Ninh Landmarks", d: "Bilingual reel showcasing bays, cliffs, and coastal scenery." },
      zh: { t: "短视频2：广宁名胜", d: "展现海湾与海岸风光的双语短视频。" },
      ko: { t: "릴스 2: 꽝닌 명소", d: "만과 해안 풍경을 담은 이중언어 릴스." } },
    { id: "reel-con-nguoi", cat: "resources", badge: "Reels • Con người", kind: "video", url: "#con-nguoi-qn",
      vi: { t: "Reel 3: Con người & nhịp sống Quảng Ninh", d: "Câu chuyện hiếu khách, bản sắc vùng mỏ – biên giới và thế hệ trẻ 11A6." },
      en: { t: "Reel 3: People of Quang Ninh", d: "Stories of resilience, borderland culture, and 11A6 youth." },
      zh: { t: "短视频3：广宁人与生活", d: "讲述边城人文底蕴与11A6青年风貌。" },
      ko: { t: "릴스 3: 꽝닌의 사람들", d: "국경 지역 문화와 11A6 학생들의 이야기." } },
    { id: "art-qn", cat: "ebook", badge: "Tranh vẽ", kind: "image", url: "11a6.jpg",
      vi: { t: "Tranh: Em vẽ thành phố Quảng Ninh", d: "Tác phẩm số hóa thể hiện tình yêu quê hương và khát vọng phát triển." },
      en: { t: "Artwork: Painting Quang Ninh City", d: "Digitized student illustration celebrating hometown pride." },
      zh: { t: "画作：我心中的广宁市", d: "展现家乡热爱与城市愿景的学生数字画作。" },
      ko: { t: "그림: 내가 그린 꽝닌시", d: "고향 사랑과 발전 염원을 담은 학생 작품." } },
    { id: "intro-1", cat: "ebook", badge: "Giới thiệu sách 1", kind: "book", page: 0, url: "#shelf",
      vi: { t: "Giới thiệu sách 1: Dấu ấn vùng Đông Bắc", d: "Tóm tắt bối cảnh, giá trị tư liệu và lý do nên đọc." },
      en: { t: "Book Intro 1: Northeast Imprints", d: "Overview, archival value, and reading highlights." },
      zh: { t: "荐书1：东北印记", d: "概述史料价值与阅读亮点。" },
      ko: { t: "도서 소개 1: 동북부의 흔적", d: "자료 가치와 핵심 포인트 요약." } },
    { id: "intro-2", cat: "ebook", badge: "Giới thiệu sách 2", kind: "book", page: 1, url: "#shelf",
      vi: { t: "Giới thiệu sách 2: Văn hóa biển đảo & biên cương", d: "Góc nhìn lịch sử – địa lý dễ tiếp cận cho học sinh THPT." },
      en: { t: "Book Intro 2: Seas & Borders", d: "Accessible historical and geographic perspectives." },
      zh: { t: "荐书2：海岛与边疆文化", d: "面向高中生的历史地理导读。" },
      ko: { t: "도서 소개 2: 바다와 국경 문화", d: "고등학생을 위한 역사·지리 안내." } },
    { id: "rev-1", cat: "ebook", badge: "Review HS 1", kind: "book", page: 2, url: "#shelf",
      vi: { t: "Review học sinh #1", d: "Cảm nhận sâu sắc về nhân vật và thông điệp nhân văn." },
      en: { t: "Student Review #1", d: "Reflections on characters and humanist themes." },
      zh: { t: "学生书评 #1", d: "围绕人物与人文主题的读后感。" },
      ko: { t: "학생 리뷰 #1", d: "인물과 인문적 메시지에 대한 감상." } },
    { id: "rev-2", cat: "ebook", badge: "Review HS 2", kind: "book", page: 3, url: "#shelf",
      vi: { t: "Review học sinh #2", d: "Ghi chú trích dẫn hay và liên hệ thực tiễn lớp 11A6." },
      en: { t: "Student Review #2", d: "Key quotes and connections to 11A6 projects." },
      zh: { t: "学生书评 #2", d: "精选摘录与11A6实践联结。" },
      ko: { t: "학생 리뷰 #2", d: "인상 깊은 구절과 11A6 활동 연계." } },
    { id: "rev-3", cat: "ebook", badge: "Review HS 3", kind: "book", page: 4, url: "#shelf",
      vi: { t: "Review học sinh #3", d: "Đánh giá nhịp kể chuyện và giá trị giáo dục lịch sử." },
      en: { t: "Student Review #3", d: "Notes on pacing and history education value." },
      zh: { t: "学生书评 #3", d: "叙事节奏与历史教育价值点评。" },
      ko: { t: "학생 리뷰 #3", d: "서사 구성과 역사 교육 가치 평가." } },
    { id: "rev-4", cat: "ebook", badge: "Review HS 4", kind: "book", page: 5, url: "#shelf",
      vi: { t: "Review học sinh #4", d: "Gợi ý nhóm bạn đọc kèm câu hỏi thảo luận." },
      en: { t: "Student Review #4", d: "Reading circle picks with discussion prompts." },
      zh: { t: "学生书评 #4", d: "读书会推荐与讨论问题。" },
      ko: { t: "학생 리뷰 #4", d: "독서 모임 추천 및 토론 질문." } }
  ];

  const PAGES = [
    { title: "Bìa • E-book Sáng tác 11A6", body: "Ấn phẩm điện tử «Em vẽ thành phố Quảng Ninh» — Trường THPT Trần Phú (Móng Cái 2)." },
    { title: "Giới thiệu sách 1 • Dấu ấn vùng Đông Bắc", body: "Khái quát lịch sử hình thành địa danh, tư liệu bản đồ cổ và giá trị lưu giữ ký ức." },
    { title: "Giới thiệu sách 2 • Văn hóa biển đảo & biên cương", body: "Kết nối tri thức địa lý – văn hóa Quảng Ninh với trải nghiệm của học sinh 11A6." },
    { title: "Review HS #1", body: "“Cuốn sách giúp mình nhìn di sản không chỉ là mốc thời gian mà là đời sống tiếp diễn.”" },
    { title: "Review HS #2", body: "“Tư liệu rõ ràng, rất hợp để làm bài thuyết trình lịch sử địa phương.”" },
    { title: "Review HS #3 & #4", body: "Tổng hợp cảm nhận #3 và #4: giữ gìn bản sắc và lan tỏa văn hóa đọc." }
  ];

  let activeCat = "all", query = "", shelfPage = 0;

  function escapeAttr(v) {
    return String(v || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  function ensureModal() {
    let m = document.getElementById("a6-modal");
    if (m) return m;
    m = document.createElement("div");
    m.id = "a6-modal";
    m.className = "a6-modal";
    m.hidden = true;
    m.innerHTML = '<div class="a6-modal-box"><button type="button" class="a6-modal-x" aria-label="Close">×</button><div class="a6-modal-body"></div></div>';
    document.body.appendChild(m);
    m.addEventListener("click", (e) => {
      if (e.target === m || e.target.closest(".a6-modal-x")) {
        const v = m.querySelector("video");
        if (v) { v.pause(); v.currentTime = 0; }
        m.hidden = true;
      }
    });
    return m;
  }

  function openVideo(item) {
    const m = ensureModal();
    const loc = item[L()] || item.vi;
    m.querySelector(".a6-modal-body").innerHTML = `
      <h3 style="margin:0 0 8px">${loc.t}</h3>
      <p style="margin:0 0 12px">${loc.d}</p>
      <video src="${escapeAttr(item.url)}" controls playsinline preload="metadata" style="width:100%;max-height:70vh;border-radius:12px;background:#000"></video>`;
    m.hidden = false;
  }

  function openQR(item) {
    const m = ensureModal(), u = T[L()] || T.vi;
    const shareUrl = `${location.origin}${location.pathname}#${item.id}`;
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(shareUrl)}`;
    m.querySelector(".a6-modal-body").innerHTML = `<h3>${u.qr}: ${(item[L()] || item.vi).t}</h3><img src="${qrSrc}" alt="QR" style="display:block;margin:12px auto;border-radius:12px"/><p style="word-break:break-all;font-size:.85rem">${shareUrl}</p>`;
    m.hidden = false;
  }

  function openPottery() {
    const m = ensureModal(), u = T[L()] || T.vi;
    m.querySelector(".a6-modal-body").innerHTML = `
      <h3>${u.potteryTitle}</h3>
      <p style="margin:6px 0 10px">${u.potteryHint}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;align-items:center">
        <span>${u.glaze}:</span>
        <button type="button" class="a6-g-btn" data-glaze="#c97b53">Đất nung</button>
        <button type="button" class="a6-g-btn" data-glaze="#2c6e91">Men lam</button>
        <button type="button" class="a6-g-btn" data-glaze="#d9a441">Men ngọc</button>
        <button type="button" class="a6-g-btn" id="a6-fire">${u.firing}</button>
        <button type="button" class="a6-g-btn" id="a6-reset">${u.reset}</button>
      </div>
      <canvas id="a6-pottery-cv" width="460" height="280" style="width:100%;border-radius:14px;background:#faf5ef;border:1px solid rgba(22,22,90,.15);touch-action:none"></canvas>
      <p id="a6-pot-status" style="margin-top:8px;font-weight:700"></p>`;
    m.hidden = false;

    const cv = document.getElementById("a6-pottery-cv"), ctx = cv.getContext("2d");
    const rows = 14, radii = Array.from({ length: rows }, (_, i) => 34 + Math.sin((i / (rows - 1)) * Math.PI) * 32);
    let glaze = "#c97b53", drawing = false;
    const drawPot = (glow) => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      const cx = cv.width / 2, topY = 42, step = 14;
      ctx.fillStyle = glow ? "#ff944d" : glaze;
      ctx.beginPath();
      for (let i = 0; i < rows; i++) { const y = topY + i * step, r = radii[i]; if (i === 0) ctx.moveTo(cx - r, y); else ctx.lineTo(cx - r, y); }
      for (let i = rows - 1; i >= 0; i--) { ctx.lineTo(cx + radii[i], topY + i * step); }
      ctx.closePath(); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = "#16165A"; ctx.stroke();
    };
    const shape = (e) => {
      const rect = cv.getBoundingClientRect();
      const x = (e.clientX - rect.left) * (cv.width / rect.width);
      const y = (e.clientY - rect.top) * (cv.height / rect.height);
      const idx = Math.round((y - 42) / 14);
      if (idx >= 0 && idx < rows) { radii[idx] = Math.max(20, Math.min(92, Math.abs(x - cv.width / 2))); drawPot(false); }
    };
    cv.addEventListener("pointerdown", (e) => { drawing = true; shape(e); });
    cv.addEventListener("pointermove", (e) => { if (drawing) shape(e); });
    window.addEventListener("pointerup", () => { drawing = false; });
    m.querySelectorAll("[data-glaze]").forEach((b) => b.addEventListener("click", () => { glaze = b.dataset.glaze; drawPot(false); }));
    document.getElementById("a6-reset").addEventListener("click", () => {
      for (let i = 0; i < rows; i++) radii[i] = 34 + Math.sin((i / (rows - 1)) * Math.PI) * 32;
      glaze = "#c97b53"; drawPot(false); document.getElementById("a6-pot-status").textContent = "";
    });
    document.getElementById("a6-fire").addEventListener("click", () => {
      drawPot(true);
      setTimeout(() => drawPot(false), 600);
      document.getElementById("a6-pot-status").textContent = u.fired;
    });
    drawPot(false);
  }

  function openShelf(pageIdx = 0) {
    shelfPage = Math.max(0, Math.min(PAGES.length - 1, pageIdx));
    const m = ensureModal(), u = T[L()] || T.vi, p = PAGES[shelfPage];
    m.querySelector(".a6-modal-body").innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <h3 style="margin:0">${u.cats.shelf} • ${shelfPage + 1}/${PAGES.length}</h3>
        <div style="display:flex;gap:6px">
          <button type="button" class="a6-g-btn" id="a6-p-prev">${u.prev}</button>
          <button type="button" class="a6-g-btn" id="a6-p-next">${u.next}</button>
        </div>
      </div>
      <div style="margin-top:14px;padding:18px;border-radius:14px;background:#fcfaf6;border:1px solid rgba(22,22,90,.14)">
        <h4 style="margin:0 0 8px">${p.title}</h4>
        <p style="margin:0;line-height:1.65">${p.body}</p>
      </div>`;
    m.hidden = false;
    document.getElementById("a6-p-prev").onclick = () => openShelf(shelfPage - 1);
    document.getElementById("a6-p-next").onclick = () => openShelf(shelfPage + 1);
  }

  function ensurePanel() {
    let p = document.getElementById("a6-features-panel");
    if (p) return p;
    const anchor = document.getElementById("a6-quick-tiles") || document.querySelector("main,.hero,.hero-lunaveres") || document.body;
    p = document.createElement("section");
    p.id = "a6-features-panel";
    p.className = "a6-features-panel";
    anchor.insertAdjacentElement("afterend", p);
    return p;
  }

  function mountHeritageVideo() {
    if (document.getElementById("a6-xa-tac-inline")) return;
    const host = document.getElementById("a6-features-panel") || document.querySelector("main,.collection") || document.body;
    if (!host) return;
    const box = document.createElement("div");
    box.id = "a6-xa-tac-inline";
    box.style.cssText = "max-width:760px;margin:16px auto;padding:16px;border-radius:16px;background:#fff;border:1px solid rgba(22,22,90,.14)";
    box.innerHTML =
      '<h3 style="margin:0 0 8px">Đền Xã Tắc (Video tư liệu)</h3>' +
      '<video src="assets/den-xa-tac.mp4" controls playsinline preload="metadata" style="width:100%;max-height:420px;border-radius:12px;background:#000"></video>';
    host.appendChild(box);
  }

  function render() {
    const l = L(), u = T[l] || T.vi, p = ensurePanel();
    const list = ITEMS.filter((it) =>
      (activeCat === "all" || it.cat === activeCat) &&
      (!query || ((it[l] || it.vi).t + (it[l] || it.vi).d + it.badge).toLowerCase().includes(query))
    );
    const catKeys = ["all", "heritage", "resources", "ebook", "shelf"];
    p.innerHTML = `
      <div class="a6-wrap">
        <div class="a6-bar">
          <input class="a6-q" type="search" placeholder="${escapeAttr(u.search)}" value="${escapeAttr(query)}" />
          <div class="a6-cats">
            ${catKeys.map((k) => `<button type="button" data-cat="${k}" class="${activeCat === k ? "is-on" : ""}">${u.cats[k]}</button>`).join("")}
            <button type="button" id="a6-open-shelf">${u.read}</button>
          </div>
        </div>
        <div class="a6-grid">
          ${list.map((it) => {
            const loc = it[l] || it.vi;
            return `<article class="a6-card">
              <div class="a6-meta"><span>${it.badge}</span><span>${u.cats[it.cat]}</span></div>
              <h3>${loc.t}</h3>
              <p>${loc.d}</p>
              <div class="a6-actions">
                ${it.kind === "pottery"
                  ? `<button type="button" class="a6-pri" data-pottery="1">${u.game}</button>`
                  : it.kind === "book"
                  ? `<button type="button" class="a6-pri" data-page="${it.page}">${u.read}</button>`
                  : it.kind === "video"
                  ? `<button type="button" class="a6-pri" data-video="${it.id}">${u.open}</button>`
                  : `<a href="${escapeAttr(it.url)}" target="_blank" rel="noopener">${u.open}</a>`}
                <button type="button" data-qr="${it.id}">${u.qr}</button>
                <button type="button" data-copy="${escapeAttr(it.url)}">${u.copy}</button>
              </div>
            </article>`;
          }).join("")}
        </div>
      </div>`;

    const input = p.querySelector(".a6-q");
    input.oninput = (e) => { query = e.target.value.trim().toLowerCase(); render(); };
    p.querySelectorAll("[data-cat]").forEach((b) => { b.onclick = () => { activeCat = b.dataset.cat; p.dataset.activeTab = activeCat; render(); }; });
    p.querySelector("#a6-open-shelf").onclick = () => openShelf(0);
    p.querySelectorAll("[data-pottery]").forEach((b) => { b.onclick = openPottery; });
    p.querySelectorAll("[data-page]").forEach((b) => { b.onclick = () => openShelf(Number(b.dataset.page)); });
    p.querySelectorAll("[data-video]").forEach((b) => { b.onclick = () => openVideo(ITEMS.find((x) => x.id === b.dataset.video)); });
    p.querySelectorAll("[data-qr]").forEach((b) => { b.onclick = () => openQR(ITEMS.find((x) => x.id === b.dataset.qr)); });
    p.querySelectorAll("[data-copy]").forEach((b) => {
      b.onclick = async () => {
        try { await navigator.clipboard.writeText(new URL(b.dataset.copy, location.href).href); } catch (_) {}
        const old = b.textContent; b.textContent = u.copied; setTimeout(() => { b.textContent = old; }, 1200);
      };
    });
    mountHeritageVideo();
  }

  window.A6Features = {
    open(cat) {
      activeCat = cat === "shelf" ? "all" : (cat || "all");
      const p = ensurePanel();
      p.style.display = "block";
      p.dataset.activeTab = activeCat;
      render();
      if (cat === "shelf") openShelf(0);
      p.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  let lastLang = L();
  render();
  mountHeritageVideo();
  setInterval(() => { if (L() !== lastLang) { lastLang = L(); render(); } }, 300);
})();
