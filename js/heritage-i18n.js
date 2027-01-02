(() => {
  const MAP = {
    en: {
      "Toàn màn hình": "Fullscreen",
      "TÀI LIỆU ĐỌC KÈM · 11A6 THPT TRẦN PHÚ": "READING MATERIAL · 11A6 TRAN PHU HIGH SCHOOL",
      "Tư liệu di sản": "Heritage Archive",
      "Đền Xã Tắc – phường Móng Cái 2, tỉnh Quảng Ninh": "Xa Tac Temple – Mong Cai 2 Ward, Quang Ninh Province",
      "Đền Xã Tắc là di tích lịch sử, văn hóa và tín ngưỡng tiêu biểu của vùng đất địa đầu Đông Bắc Tổ quốc, tọa lạc tại phường Móng Cái 2, tỉnh Quảng Ninh, bên dòng sông Ka Long thơ mộng. Ngôi đền có lịch sử lâu đời, là nơi thờ thần Xã Tắc Đại Vương cùng các vị thần linh và những bậc tiền nhân có công khai phá, xây dựng, bảo vệ vùng đất biên cương. Trải qua nhiều thăng trầm lịch sử, Đền Xã Tắc vẫn giữ nguyên giá trị tâm linh và ý nghĩa thiêng liêng về chủ quyền lãnh thổ, trở thành điểm tựa tinh thần của người dân địa phương. Ngày nay, nơi đây không chỉ là chốn linh thiêng để người dân và du khách dâng hương, cầu bình an mà còn là biểu tượng văn hóa, lịch sử, góp phần gìn giữ truyền thống dân tộc nơi địa đầu Tổ quốc.": "Xa Tac Temple is a signature historical, cultural, and spiritual relic in Vietnam's northeastern borderland, located in Mong Cai 2 Ward, Quang Ninh Province, beside the Ka Long River. With a long history, it honors Xa Tac Dai Vuong along with guardian deities and pioneering ancestors. Through historical ups and downs, it preserves sacred sovereignty values and serves as a spiritual anchor and cultural symbol for locals and visitors.",
      "Phim tư liệu song ngữ giới thiệu di tích lịch sử – văn hóa Đền Xã Tắc (phường Móng Cái 2, tỉnh Quảng Ninh) trong dự án Tủ sách số 11A6 – THPT Trần Phú.": "Bilingual documentary introducing the historical and cultural relic of Xa Tac Temple (Mong Cai 2 Ward, Quang Ninh Province) in the 11A6 Digital Library – Tran Phu High School project.",
      "Thông tin di tích": "Relic Information",
      "Địa điểm": "Location",
      "Phường Móng Cái 2, tỉnh Quảng Ninh": "Mong Cai 2 Ward, Quang Ninh Province",
      "Cảnh quan gắn kết": "Associated Landscape",
      "Ven sông Ka Long, vùng biên giới Đông Bắc": "Along Ka Long River, Northeast borderland",
      "Đối tượng thờ tự": "Deities Worshiped",
      "Thần Xã Tắc Đại Vương & tiền nhân khai mở": "Xa Tac Great Deity & pioneering ancestors",
      "Loại hình giá trị": "Value Categories",
      "Lịch sử – văn hóa – tín ngưỡng – chủ quyền": "History – Culture – Belief – Sovereignty",
      "BẢN ĐỒ VỊ TRÍ DI TÍCH": "RELIC LOCATION MAP",
      "Định hướng tham quan Móng Cái 2": "Mong Cai 2 Visiting Guide",
      "Mở bản đồ khu vực Đền Xã Tắc trên Google Maps để tra cứu đường đi và khoảng cách từ trung tâm phường.": "Open the Xa Tac Temple area on Google Maps to check directions and distance from the ward center.",
      "Mở trên Google Maps": "Open on Google Maps",
      "KHÁM PHÁ KIẾN TRÚC": "ARCHITECTURAL EXPLORATION",
      "Không gian & biểu tượng 11A6": "11A6 Spaces & Symbols",
      "Đối chiếu cổng tam quan, khu thờ tự và postcard số để làm nổi bật chi tiết kiến trúc trong bài thuyết trình.": "Compare the three-entrance gate, worship halls, and digital postcards to highlight architectural details in presentations."
    },
    zh: {
      "Toàn màn hình": "全屏",
      "TÀI LIỆU ĐỌC KÈM · 11A6 THPT TRẦN PHÚ": "配套阅读资料 · 陈富高中 11A6",
      "Tư liệu di sản": "遗产档案",
      "Đền Xã Tắc – phường Móng Cái 2, tỉnh Quảng Ninh": "社稷庙 · 广宁省芒街2坊",
      "Đền Xã Tắc là di tích lịch sử, văn hóa và tín ngưỡng tiêu biểu của vùng đất địa đầu Đông Bắc Tổ quốc, tọa lạc tại phường Móng Cái 2, tỉnh Quảng Ninh, bên dòng sông Ka Long thơ mộng. Ngôi đền có lịch sử lâu đời, là nơi thờ thần Xã Tắc Đại Vương cùng các vị thần linh và những bậc tiền nhân có công khai phá, xây dựng, bảo vệ vùng đất biên cương. Trải qua nhiều thăng trầm lịch sử, Đền Xã Tắc vẫn giữ nguyên giá trị tâm linh và ý nghĩa thiêng liêng về chủ quyền lãnh thổ, trở thành điểm tựa tinh thần của người dân địa phương. Ngày nay, nơi đây không chỉ là chốn linh thiêng để người dân và du khách dâng hương, cầu bình an mà còn là biểu tượng văn hóa, lịch sử, góp phần gìn giữ truyền thống dân tộc nơi địa đầu Tổ quốc.": "社稷庙是祖国东北边疆具有代表性的历史、文化与信仰遗迹，坐落于广宁省芒街2坊、卡龙河畔。庙宇历史悠久，供奉社稷大王神及众神明与开疆拓土的先贤。历经历史变迁，社稷庙依然承载着神圣的主权意义与精神寄托，是当地民众与游客祈福的文化象征。",
      "Phim tư liệu song ngữ giới thiệu di tích lịch sử – văn hóa Đền Xã Tắc (phường Móng Cái 2, tỉnh Quảng Ninh) trong dự án Tủ sách số 11A6 – THPT Trần Phú.": "双语纪录片介绍广宁省芒街2坊社稷庙历史文化遗迹（陈富高中 11A6 数字图书馆项目）。",
      "Thông tin di tích": "遗迹信息",
      "Địa điểm": "地点",
      "Phường Móng Cái 2, tỉnh Quảng Ninh": "广宁省芒街2坊",
      "Cảnh quan gắn kết": "关联景观",
      "Ven sông Ka Long, vùng biên giới Đông Bắc": "卡龙河畔，东北边境地区",
      "Đối tượng thờ tự": "祭祀对象",
      "Thần Xã Tắc Đại Vương & tiền nhân khai mở": "社稷大王神与开垦先贤",
      "Loại hình giá trị": "价值类型",
      "Lịch sử – văn hóa – tín ngưỡng – chủ quyền": "历史 · 文化 · 信仰 · 主权",
      "BẢN ĐỒ VỊ TRÍ DI TÍCH": "遗迹位置地图",
      "Định hướng tham quan Móng Cái 2": "芒街2坊游览指引",
      "Mở bản đồ khu vực Đền Xã Tắc trên Google Maps để tra cứu đường đi và khoảng cách từ trung tâm phường.": "在 Google Maps 打开社稷庙区域地图，查询路线与距离坊中心的远近。",
      "Mở trên Google Maps": "在 Google Maps 中打开",
      "KHÁM PHÁ KIẾN TRÚC": "建筑探索",
      "Không gian & biểu tượng 11A6": "11A6 空间与象征",
      "Đối chiếu cổng tam quan, khu thờ tự và postcard số để làm nổi bật chi tiết kiến trúc trong bài thuyết trình.": "对照三关门、祭祀空间与数字明信片，在讲解中突出建筑细节。"
    },
    ko: {
      "Toàn màn hình": "전체 화면",
      "TÀI LIỆU ĐỌC KÈM · 11A6 THPT TRẦN PHÚ": "읽기 자료 · 쩐푸 고등학교 11A6",
      "Tư liệu di sản": "유산 자료",
      "Đền Xã Tắc – phường Móng Cái 2, tỉnh Quảng Ninh": "사직묘 · 꽝닌성 몽까이2동",
      "Đền Xã Tắc là di tích lịch sử, văn hóa và tín ngưỡng tiêu biểu của vùng đất địa đầu Đông Bắc Tổ quốc, tọa lạc tại phường Móng Cái 2, tỉnh Quảng Ninh, bên dòng sông Ka Long thơ mộng. Ngôi đền có lịch sử lâu đời, là nơi thờ thần Xã Tắc Đại Vương cùng các vị thần linh và những bậc tiền nhân có công khai phá, xây dựng, bảo vệ vùng đất biên cương. Trải qua nhiều thăng trầm lịch sử, Đền Xã Tắc vẫn giữ nguyên giá trị tâm linh và ý nghĩa thiêng liêng về chủ quyền lãnh thổ, trở thành điểm tựa tinh thần của người dân địa phương. Ngày nay, nơi đây không chỉ là chốn linh thiêng để người dân và du khách dâng hương, cầu bình an mà còn là biểu tượng văn hóa, lịch sử, góp phần gìn giữ truyền thống dân tộc nơi địa đầu Tổ quốc.": "사직묘는 꽝닌성 몽까이2동 까롱강변에 위치한 동북 국경 지역의 대표적 역사·문화·신앙 유적입니다. 오랜 역사 속에서 사직대왕신과 개척 선조들을 모셔 왔으며, 오늘날에도 영토 주권의 의미와 지역 주민·방문객의 정신적 지주가 되는 문화 상징입니다.",
      "Phim tư liệu song ngữ giới thiệu di tích lịch sử – văn hóa Đền Xã Tắc (phường Móng Cái 2, tỉnh Quảng Ninh) trong dự án Tủ sách số 11A6 – THPT Trần Phú.": "쩐푸 고등학교 11A6 디지털 도서관 프로젝트의 사직묘(꽝닌성 몽까이2동) 역사·문화 유적 소개 이중언어 다큐멘터리입니다.",
      "Thông tin di tích": "유적 정보",
      "Địa điểm": "위치",
      "Phường Móng Cái 2, tỉnh Quảng Ninh": "꽝닌성 몽까이2동",
      "Cảnh quan gắn kết": "연계 경관",
      "Ven sông Ka Long, vùng biên giới Đông Bắc": "까롱강변, 동북 국경 지역",
      "Đối tượng thờ tự": "봉안 대상",
      "Thần Xã Tắc Đại Vương & tiền nhân khai mở": "사직대왕신 및 개척 선조",
      "Loại hình giá trị": "가치 유형",
      "Lịch sử – văn hóa – tín ngưỡng – chủ quyền": "역사 · 문화 · 신앙 · 주권",
      "BẢN ĐỒ VỊ TRÍ DI TÍCH": "유적 위치 지도",
      "Định hướng tham quan Móng Cái 2": "몽까이2동 탐방 안내",
      "Mở bản đồ khu vực Đền Xã Tắc trên Google Maps để tra cứu đường đi và khoảng cách từ trung tâm phường.": "Google 지도에서 사직묘 주변을 열어 동 중심부로부터의 경로와 거리를 확인하세요.",
      "Mở trên Google Maps": "Google 지도에서 열기",
      "KHÁM PHÁ KIẾN TRÚC": "건축 탐구",
      "Không gian & biểu tượng 11A6": "11A6 공간 및 상징",
      "Đối chiếu cổng tam quan, khu thờ tự và postcard số để làm nổi bật chi tiết kiến trúc trong bài thuyết trình.": "삼문, 제향 공간, 디지털 엽서를 비교해 발표에서 건축 세부 요소를 강조하세요."
    }
  };

  const ORIGIN = new WeakMap();
  let lockedLang = null;

  const getLang = () => {
    if (lockedLang) return lockedLang;
    const activeBtn = [...document.querySelectorAll("button, a")].find((el) => {
      const txt = (el.textContent || "").trim().toUpperCase();
      if (!["VI", "EN", "中文", "한국어"].includes(txt)) return false;
      const bg = getComputedStyle(el).backgroundColor;
      return el.getAttribute("aria-pressed") === "true" || el.classList.contains("active") || (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent" && !bg.includes("255, 255, 255"));
    });
    if (activeBtn) {
      const t = activeBtn.textContent.trim().toUpperCase();
      if (t === "EN") return "en";
      if (t === "中文") return "zh";
      if (t === "한국어") return "ko";
      return "vi";
    }
    const s = (localStorage.getItem("tusachso_11a6_lang") || "").toLowerCase();
    if (["vi", "en", "zh", "ko"].includes(s)) return s;
    const l = (document.documentElement.lang || "vi").toLowerCase();
    return l.startsWith("en") ? "en" : l.startsWith("zh") ? "zh" : l.startsWith("ko") ? "ko" : "vi";
  };

  const translateHeritage = () => {
    const lang = getLang();
    const dict = MAP[lang] || null;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const n = walker.currentNode;
      if (!n.parentElement || n.parentElement.closest("#ebook-showcase, script, style")) continue;
      const raw = n.nodeValue;
      if (!raw || !raw.trim()) continue;
      if (!ORIGIN.has(n)) ORIGIN.set(n, raw);
      nodes.push(n);
    }
    nodes.forEach((n) => {
      const base = ORIGIN.get(n);
      const trimmed = base.trim();
      if (lang === "vi") {
        if (n.nodeValue !== base) n.nodeValue = base;
        return;
      }
      if (dict && dict[trimmed]) {
        const next = base.replace(trimmed, dict[trimmed]);
        if (n.nodeValue !== next) n.nodeValue = next;
      }
    });
  };

  let obs = null;
  let timer = null;
  const run = () => {
    if (obs) obs.disconnect();
    try { translateHeritage(); }
    finally {
      if (obs) obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
    }
  };
  const sched = () => { clearTimeout(timer); timer = setTimeout(run, 200); };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button, a");
    if (btn) {
      const txt = (btn.textContent || "").trim().toUpperCase();
      if (txt === "EN") lockedLang = "en";
      else if (txt === "中文") lockedLang = "zh";
      else if (txt === "한국어") lockedLang = "ko";
      else if (txt === "VI") lockedLang = "vi";
    }
    sched();
  });
  window.addEventListener("hashchange", sched);
  obs = new MutationObserver(sched);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(run, 150));
  else setTimeout(run, 150);
})();
