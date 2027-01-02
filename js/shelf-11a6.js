(() => {
  const SCENES = [
    { bg1: "#fef08a", bg2: "#bae6fd", fg: "#0f172a", badge: "#ef4444", motif: "sea" },
    { bg1: "#fde68a", bg2: "#bbf7d0", fg: "#14532d", badge: "#16a34a", motif: "meadow" },
    { bg1: "#fecdd3", bg2: "#fde68a", fg: "#4c0519", badge: "#be123c", motif: "lantern" },
    { bg1: "#ddd6fe", bg2: "#fbcfe8", fg: "#2e1065", badge: "#7c3aed", motif: "moon" },
    { bg1: "#fed7aa", bg2: "#fef3c7", fg: "#431407", badge: "#c2410c", motif: "sun" },
    { bg1: "#cffafe", bg2: "#e0e7ff", fg: "#083344", badge: "#0284c7", motif: "waves" }
  ];

  const esc = (s) => String(s || "").replace(/[<&>"]/g, (m) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[m]));

  const makeArtCover = (title, author, tag, idx) => {
    const sc = SCENES[idx % SCENES.length];
    const t = esc(title).slice(0, 28);
    const a = esc(author).slice(0, 30);
    const g = esc(tag).slice(0, 14);
    const motifSvg =
      sc.motif === "sea"
        ? `<path d="M0 220 Q120 185 240 220 T480 220 L480 320 L0 320 Z" fill="#0284c7" fill-opacity="0.35"/><circle cx="385" cy="92" r="42" fill="#fb923c" fill-opacity="0.65"/><path d="M110 235 Q165 155 235 205 Q275 165 320 235 Z" fill="#ffffff" fill-opacity="0.65"/>`
        : sc.motif === "meadow"
        ? `<path d="M0 235 Q160 190 310 230 T480 225 L480 320 L0 320 Z" fill="#22c55e" fill-opacity="0.45"/><circle cx="90" cy="245" r="14" fill="#facc15"/><circle cx="145" cy="260" r="11" fill="#fde047"/><circle cx="350" cy="242" r="15" fill="#facc15"/>`
        : sc.motif === "lantern"
        ? `<circle cx="120" cy="110" r="24" fill="#f43f5e" fill-opacity="0.55"/><circle cx="370" cy="135" r="20" fill="#fb7185" fill-opacity="0.5"/><path d="M0 250 Q240 205 480 250 L480 320 L0 320 Z" fill="#881337" fill-opacity="0.22"/>`
        : sc.motif === "moon"
        ? `<circle cx="375" cy="95" r="46" fill="#fef08a" fill-opacity="0.85"/><path d="M0 245 Q180 205 480 250 L480 320 L0 320 Z" fill="#4c1d95" fill-opacity="0.28"/>`
        : sc.motif === "sun"
        ? `<circle cx="240" cy="175" r="78" fill="#fb923c" fill-opacity="0.35"/><path d="M0 255 Q240 215 480 255 L480 320 L0 320 Z" fill="#9a3412" fill-opacity="0.25"/>`
        : `<path d="M0 210 Q120 250 240 210 T480 210 L480 320 L0 320 Z" fill="#0ea5e9" fill-opacity="0.35"/><path d="M0 250 Q160 220 320 255 T480 245 L480 320 L0 320 Z" fill="#0369a1" fill-opacity="0.35"/>`;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">
      <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${sc.bg1}"/><stop offset="100%" stop-color="${sc.bg2}"/></linearGradient></defs>
      <rect width="480" height="320" fill="url(#bg)"/>
      ${motifSvg}
      <rect x="20" y="20" width="440" height="280" rx="18" fill="none" stroke="${sc.fg}" stroke-opacity="0.22" stroke-width="2"/>
      <rect x="34" y="34" width="112" height="28" rx="14" fill="${sc.badge}"/>
      <text x="90" y="53" fill="#ffffff" font-family="Arial,sans-serif" font-size="13" font-weight="700" text-anchor="middle">${g}</text>
      <text x="36" y="138" fill="${sc.fg}" font-family="Georgia,serif" font-size="28" font-weight="700">${t}</text>
      <text x="36" y="282" fill="${sc.fg}" font-family="Arial,sans-serif" font-size="13" font-weight="600">${a}</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  };

  const BOOKS = [
    {
      id: "chuyen-con-meo",
      category: "youth",
      i18n: {
        vi: {
          title: "Chuyện con mèo dạy hải âu bay",
          author: "Luis Sepúlveda",
          tag: "Tuổi thơ",
          summary: "Lời hứa giữ trọn tình thương giữa bầy mèo cảng và chú hải âu non Kengah.",
          chapters: [
            "Chương 1: Lời hứa bên vũng dầu",
            "Hải âu mẹ Kengah kiệt sức vì vệt dầu loang trên biển. Trước khi trút hơi thở cuối, cô gửi gắm quả trứng cho chú mèo mun to lớn Zorba cùng ba lời hứa.",
            "Chương 2: Ấp trứng trong căn bếp",
            "Cả bầy mèo học cách giữ nhiệt, canh chừng và bảo vệ quả trứng nhỏ. Khi mỏ chim gõ vỡ vỏ, Zorba trở thành người cha bất đắc dĩ.",
            "Chương 3: Học bay từ rìa tháp",
            "Không ai trong bầy biết bay, nhưng tình yêu thương khiến họ tìm đến nhà thơ để dạy Lucky cất cánh giữa bầu trời Hamburg."
          ]
        },
        en: {
          title: "The Story of a Seagull and the Cat Who Taught Her to Fly",
          author: "Luis Sepulveda",
          tag: "Youth",
          summary: "A harbor cat keeps his promise to raise and teach a young gull to fly.",
          chapters: [
            "Chapter 1: Three Promises",
            "Caught in an oil slick, Kengah entrusts her egg to Zorba.",
            "Chapter 2: Raising Lucky",
            "The cats guard the nest until the hatchling arrives.",
            "Chapter 3: Taking Flight",
            "With courage and care, Lucky finally soars."
          ]
        },
        zh: {
          title: "《海鸥与猫》",
          author: "路易斯·塞普尔维达",
          tag: "青春",
          summary: "黑猫佐尔巴信守承诺，抚养小海鸥并教它飞翔。",
          chapters: [
            "第一章：三个约定",
            "海鸥妈妈在油污中将蛋托付给佐尔巴。",
            "第二章：守护",
            "猫咪们齐心协力陪伴小海鸥长大。",
            "第三章：起飞",
            "爱让它勇敢展开翅膀。"
          ]
        },
        ko: {
          title: "갈매기에게 나는 법을 가르쳐 준 고양이",
          author: "루이스 세풀베다",
          tag: "청춘",
          summary: "약속을 지킨 항구 고양이와 어린 갈매기의 비행.",
          chapters: [
            "1장: 세 가지 약속",
            "케נג아는 조르바에게 알을 맡깁니다.",
            "2장: 함께한 시간",
            "고양이들이 럭키를 지켜 줍니다.",
            "3장: 비상",
            "사랑이 날개를 펼치게 합니다."
          ]
        }
      }
    },
    {
      id: "cam-ngot",
      category: "novel",
      i18n: {
        vi: {
          title: "Cây cam ngọt của tôi",
          author: "José Mauro de Vasconcelos",
          tag: "Tiểu thuyết",
          summary: "Zezé lớn lên giữa thiếu thốn nhưng giữ trọn trí tưởng tượng và tình yêu thương.",
          chapters: [
            "Chương 1: Cậu bé 5 tuổi và cây cam Minguinho",
            "Ở khu phố nghèo Rio de Janeiro, Zezé tự đặt tên cho từng gốc cây. Chỉ có cây cam ngọt nhỏ bé ở góc sân mới chịu lắng nghe những câu chuyện dài bất tận của cậu.",
            "Chương 2: Những trò nghịch ngợm và đòn roi",
            "Không ai có thời gian kiên nhẫn với một đứa trẻ quá nhạy cảm. Những trận đòn khiến Zezé thu mình lại, nhưng trong lòng cậu vẫn âm ỉ khát khao được hiểu.",
            "Chương 3: Ông Bồ (Portuga)",
            "Cuộc gặp gỡ với ông Bồ đổi thay cả thế giới của Zezé. Lần đầu tiên có người lớn gọi cậu bằng sự dịu dàng, dạy cậu biết nhận ra giá trị của bản thân.",
            "Chương 4: Nỗi buồn không tên",
            "Khi người thương rời đi, Zezé học cách giữ ký ức đẹp như một phần không thể mất."
          ]
        },
        en: { title: "My Sweet Orange Tree", author: "Jose Mauro de Vasconcelos", tag: "Novel", summary: "Zeze's imagination and longing for tenderness.", chapters: ["Chapter 1: Minguinho", "Zeze confides in a tiny sweet orange tree.", "Chapter 2: Portuga", "Kindness changes Zeze's world."] },
        zh: { title: "《我亲爱的甜橙树》", author: "瓦斯康塞洛斯", tag: "小说", summary: "泽泽在想象与现实之间学会爱。", chapters: ["第一章：小甜橙树", "倾诉心事的角落。", "第二章：老葡", "温柔改变童年。"] },
        ko: { title: "나의 라임 오렌지나무", author: "바스콘셀루스", tag: "소설", summary: "상상력과 다정함의 기록.", chapters: ["1장: 밍기뉴", "작은 나무와의 대화.", "2장: 뽀르뚜까", "첫 온기."] }
      }
    },
    {
      id: "hoa-vang",
      category: "youth",
      i18n: {
        vi: {
          title: "Tôi thấy hoa vàng trên cỏ xanh",
          author: "Nguyễn Nhật Ánh",
          tag: "Tuổi thơ",
          summary: "Mùa hè miền Trung, tình anh em Thiều – Tường và những rung động đầu đời.",
          chapters: [
            "Chương 1: Xóm nhỏ ven biển",
            "Hai anh em Thiều và Tường lớn lên cùng tiếng sóng, những buổi thả diều và lời kể chuyện ma rùng rợn mỗi tối.",
            "Chương 2: Vết nứt trong lòng anh em",
            "Sự ghen tị trẻ con từng khiến Thiều phạm sai lầm. Khi Tường gặp nạn, cậu mới thấm thía giá trị của hai chữ gia đình.",
            "Chương 3: Hoa vàng sau cơn mưa",
            "Tha thứ không xóa hết quá khứ, nhưng giúp hai anh em bước tiếp nhẹ nhõm hơn."
          ]
        },
        en: { title: "Yellow Flowers on the Green Grass", author: "Nguyen Nhat Anh", tag: "Youth", summary: "Brothers Thieu and Tuong in summer.", chapters: ["Chapter 1: By the Coast", "Kites and stories.", "Chapter 2: Forgiveness", "Lasting family bonds."] },
        zh: { title: "《绿草地上看见黄花》", author: "阮日映", tag: "青春", summary: "兄弟情谊与和解。", chapters: ["第一章：海边", "夏日记忆。", "第二章：原谅", "温暖延续。"] },
        ko: { title: "푸른 잔디 위 노란 꽃을 보았어", author: "응우옌 냣 아인", tag: "청춘", summary: "형제의 여름 기억.", chapters: ["1장: 바닷가", "어린 시절.", "2장: 용서", "남은 온기."] }
      }
    },
    {
      id: "tuoi-tho-du-doi",
      category: "history",
      i18n: {
        vi: {
          title: "Tuổi thơ dữ dội",
          author: "Phùng Quán",
          tag: "Lịch sử",
          summary: "Đội thiếu niên trinh sát trung đoàn Trần Cao Vân giữa khói lửa.",
          chapters: [
            "Chương 1: Đội thiếu niên trinh sát",
            "Mừng, Lượm, Quỳnh sơn ca mang theo sự lém lỉnh của tuổi học trò vào những nhiệm vụ đặc biệt.",
            "Chương 2: Đêm vượt sông",
            "Giữa mưa bom, sự đồng đội giữ vững nhịp tim từng người.",
            "Chương 3: Dư âm lịch sử",
            "Tuổi trẻ ấy nhắc thế hệ sau trân trọng từng ngày bình yên."
          ]
        },
        en: { title: "Fierce Childhood", author: "Phung Quan", tag: "History", summary: "Young scouts remembered with gratitude.", chapters: ["Chapter 1: Scouts", "Courage in hardship.", "Chapter 2: Peace", "Remembering sacrifice."] },
        zh: { title: "《峥嵘童年》", author: "冯贯", tag: "历史", summary: "少年侦察兵的英勇。", chapters: ["第一章：出征", "坚毅守望。", "第二章：铭记", "珍惜和平。"] },
        ko: { title: "거친 어린 시절", author: "풍 꽌", tag: "역사", summary: "소년 정찰대의 용기.", chapters: ["1장: 정찰대", "연대의 힘.", "2장: 기억", "평화의 무게."] }
      }
    },
    {
      id: "truyen-kieu",
      category: "history",
      i18n: {
        vi: {
          title: "Truyện Kiều",
          author: "Nguyễn Du",
          tag: "Lịch sử",
          summary: "Kiệt tác chữ Nôm về tài hoa, hiếu nghĩa và phẩm giá con người.",
          chapters: [
            "Phần 1: Đêm thanh minh & gặp gỡ",
            "Ba chị em du xuân, những câu lục bát tinh tế mở ra bi kịch và vẻ đẹp tâm hồn Thúy Kiều.",
            "Phần 2: Chữ hiếu và lựa chọn",
            "Giữa gia biến, Kiều đặt trách nhiệm gia đình lên trước hạnh phúc riêng.",
            "Phần 3: Giá trị nhân bản",
            "Qua mười lăm năm lưu lạc, tác phẩm khẳng định sức sống bền bỉ của lương tri."
          ]
        },
        en: { title: "The Tale of Kieu", author: "Nguyen Du", tag: "History", summary: "Classic verse on resilience.", chapters: ["Part 1: Spring", "Lyrical opening.", "Part 2: Dignity", "Enduring spirit."] },
        zh: { title: "《金云翘传》", author: "阮攸", tag: "历史", summary: "古典叙事长诗。", chapters: ["第一篇：初遇", "诗句之美。", "第二篇：风骨", "尊严长存。"] },
        ko: { title: "김반전", author: "응우옌 주", tag: "역사", summary: "고전 서사시.", chapters: ["1부: 만남", "운율의 미학.", "2부: 존엄", "남은 울림."] }
      }
    },
    {
      id: "chi-pheo",
      category: "novel",
      i18n: {
        vi: {
          title: "Chí Phèo",
          author: "Nam Cao",
          tag: "Tiểu thuyết",
          summary: "Bi kịch tha hóa ở làng Vũ Đại và bát cháo hành thức tỉnh lương tri.",
          chapters: [
            "Phần 1: Tiếng chửi đầu làng",
            "Bị đẩy ra khỏi cộng đồng, Chí Phèo dùng men rượu và sự hung hãn để tự vệ.",
            "Phần 2: Bát cháo hành của thị Nở",
            "Sự quan tâm bình dị khơi dậy mong ước hoàn lương tưởng đã tắt.",
            "Phần 3: Cánh cửa bị khép lại",
            "Định kiến xã hội đẩy nhân vật vào bế tắc, để lại câu hỏi về lòng trắc ẩn."
          ]
        },
        en: { title: "Chi Pheo", author: "Nam Cao", tag: "Novel", summary: "Alienation and a brief awakening.", chapters: ["Part 1: Outcast", "Rural tragedy.", "Part 2: Soup", "Hope rekindled."] },
        zh: { title: "《志明》", author: "南高", tag: "小说", summary: "异化与微弱觉醒。", chapters: ["第一篇：边缘", "旧村悲歌。", "第二篇：葱粥", "善意之光。"] },
        ko: { title: "치페오", author: "남 까오", tag: "소설", summary: "소외와 양심의 불씨.", chapters: ["1부: 소외", "편견의 벽.", "2부: 파죽", "짧은 희망."] }
      }
    },
    {
      id: "hai-dua-tre",
      category: "youth",
      i18n: {
        vi: {
          title: "Hai đứa trẻ",
          author: "Thạch Lam",
          tag: "Tuổi thơ",
          summary: "Chiều tà phố huyện, ngọn đèn dầu leo lét và chuyến tàu đêm.",
          chapters: [
            "Phần 1: Hoàng hôn phố huyện",
            "Tiếng trống thu không, mùi cát bụi và những gánh hàng nhỏ tạo nên bức tranh tĩnh lặng.",
            "Phần 2: Chờ đợi trong bóng tối",
            "Liên và An ngồi bên nhau, đếm từng ánh lửa nhỏ giữa đêm dài.",
            "Phần 3: Chuyến tàu đêm",
            "Đoàn tàu rực sáng lướt qua chỉ vài giây nhưng đủ thắp lên khát vọng đổi đời."
          ]
        },
        en: { title: "Two Children", author: "Thach Lam", tag: "Youth", summary: "Dusk and the night train.", chapters: ["Part 1: Dusk", "Quiet town.", "Part 2: Train", "Lingering hope."] },
        zh: { title: "《两个孩子》", author: "石蓝", tag: "青春", summary: "暮色与夜车。", chapters: ["第一篇：黄昏", "宁静街巷。", "第二篇：夜车", "远方微光。"] },
        ko: { title: "두 아이", author: "탁 람", tag: "청춘", summary: "황혼과 밤기차.", chapters: ["1부: 황혼", "작은 읍내.", "2부: 밤기차", "기다림."] }
      }
    },
    {
      id: "bach-dang-giang-phu",
      category: "history",
      i18n: {
        vi: {
          title: "Bạch Đằng giang phú",
          author: "Trương Hán Siêu",
          tag: "Di sản",
          summary: "Khúc tráng ca bên dòng sông lịch sử: sức mạnh giữ nước ở lòng dân.",
          chapters: [
            "Phần 1: Dấu xưa sóng vỗ",
            "Khách hoài cổ dừng chân trước bến cũ, nghe gió ngàn kể lại chiến công xưa.",
            "Phần 2: Hào khí bất diệt",
            "Tư tưởng nhân nghĩa và đoàn kết vang vọng qua bao thế kỷ."
          ]
        },
        en: { title: "Rhapsody on Bach Dang River", author: "Truong Han Sieu", tag: "Heritage", summary: "Unity outlasts terrain.", chapters: ["Part 1: Echoes", "Old river.", "Part 2: Spirit", "Enduring pride."] },
        zh: { title: "《白藤江赋》", author: "张汉超", tag: "遗产", summary: "怀古长歌。", chapters: ["第一篇：怀古", "江风回响。", "第二篇：人和", "精神长存。"] },
        ko: { title: "박당강부", author: "쯔엉 한 시에우", tag: "유산", summary: "역사의 강가.", chapters: ["1부: 회고", "승리의 흔적.", "2부: 기개", "화합의 힘."] }
      }
    },
    {
      id: "lao-hac",
      category: "novel",
      i18n: {
        vi: {
          title: "Lão Hạc",
          author: "Nam Cao",
          tag: "Tiểu thuyết",
          summary: "Tình phụ tử, lòng tự trọng và sự hy sinh lặng lẽ.",
          chapters: [
            "Phần 1: Cậu Vàng",
            "Trong cảnh cô đơn, con chó nhỏ là niềm an ủi lớn nhất của lão Hạc.",
            "Phần 2: Nhân cách cao đẹp",
            "Lão thà chịu đói chứ nhất quyết không bán mảnh vườn dành cho con trai."
          ]
        },
        en: { title: "Old Hac", author: "Nam Cao", tag: "Novel", summary: "Quiet dignity.", chapters: ["Part 1: Dog", "Companionship.", "Part 2: Dignity", "Sacrifice."] },
        zh: { title: "《哈老汉》", author: "南高", tag: "小说", summary: "尊严与付出。", chapters: ["第一篇：小狗", "相依。", "第二篇：风骨", "坚守。"] },
        ko: { title: "학 영감", author: "남 까오", tag: "소설", summary: "아버지의 존엄.", chapters: ["1부: 황구", "위로.", "2부: 품격", "희생."] }
      }
    },
    {
      id: "gom-van-ninh",
      category: "heritage",
      i18n: {
        vi: {
          title: "Gốm sứ Vạn Ninh – Móng Cái",
          author: "Tư liệu 11A6 • Quảng Ninh",
          tag: "Di sản",
          summary: "Nghề gốm ven biên giới Móng Cái, kỹ thuật nung lửa và ký ức giao thương.",
          chapters: [
            "Chương 1: Vùng đất ven sông biên giới",
            "Từ nguồn đất sét mịn và đường giao thương ven biển, Vạn Ninh từng là trung tâm gốm nổi tiếng.",
            "Chương 2: Bảo tồn hôm nay",
            "Số hóa tư liệu giúp thế hệ trẻ tiếp cận di sản địa phương dễ dàng hơn."
          ]
        },
        en: { title: "Van Ninh Ceramics", author: "11A6 Archive", tag: "Heritage", summary: "Borderland ceramic craft.", chapters: ["Chapter 1: Roots", "Kiln craft.", "Chapter 2: Archive", "Living heritage."] },
        zh: { title: "万宁陶瓷·芒街记忆", author: "11A6 档案", tag: "遗产", summary: "制瓷与商贸印记。", chapters: ["第一章：窑火", "工艺传承。", "第二章：数字", "走向未来。"] },
        ko: { title: "반닌 도자기 · 몽까이", author: "11A6 아카이브", tag: "유산", summary: "도자 공예 기록.", chapters: ["1장: 가마", "전통 기술.", "2장: 보존", "지역 유산."] }
      }
    },
    {
      id: "den-xa-tac",
      category: "heritage",
      i18n: {
        vi: {
          title: "Đền Xã Tắc & ký ức Móng Cái",
          author: "Tư liệu 11A6 • Quảng Ninh",
          tag: "Di sản",
          summary: "Không gian tâm linh lịch sử gắn với lễ hội và nếp sống cộng đồng.",
          chapters: [
            "Chương 1: Vị trí & lịch sử",
            "Ngôi đền cổ gắn liền với dấu mốc dựng đình, lập ấp nơi địa đầu Đông Bắc.",
            "Chương 2: Hành trình trải nghiệm",
            "Mỗi chuyến tham quan là một bài học lịch sử sống động ngoài trang sách."
          ]
        },
        en: { title: "Xa Tac Temple", author: "11A6 Archive", tag: "Heritage", summary: "Historic shrine and memory.", chapters: ["Chapter 1: Roots", "Early milestones.", "Chapter 2: Visits", "Living history."] },
        zh: { title: "社稷庙与芒街记忆", author: "11A6 档案", tag: "遗产", summary: "边疆历史空间。", chapters: ["第一章：渊源", "节庆仪轨。", "第二章：研学", "传承记忆。"] },
        ko: { title: "사직사당과 몽까이 기억", author: "11A6 아카이브", tag: "유산", summary: "역사와 축제.", chapters: ["1장: 배경", "전통 의례.", "2장: 탐방", "살아 있는 역사."] }
      }
    },
    {
      id: "de-men",
      category: "youth",
      i18n: {
        vi: {
          title: "Dế Mèn phiêu lưu ký",
          author: "Tô Hoài",
          tag: "Tuổi thơ",
          summary: "Chuyến đi mở mang tầm mắt của Dế Mèn từ ngông cuồng đến biết sẻ chia.",
          chapters: [
            "Chương 1: Bài học đầu đời",
            "Sự bồng bột khiến Dế Mèn trả giá đắt, mở đầu hành trình tự soi lại mình.",
            "Chương 2: Khát vọng hòa bình",
            "Thế giới muôn loài gắn kết hơn khi biết lắng nghe nhau."
          ]
        },
        en: { title: "Diary of a Cricket", author: "To Hoai", tag: "Youth", summary: "Journey to empathy.", chapters: ["Chapter 1: Lesson", "Turning point.", "Chapter 2: Harmony", "Shared world."] },
        zh: { title: "《蟋蟀记》", author: "苏怀", tag: "青春", summary: "走向共情的旅途。", chapters: ["第一章：代价", "反思起点。", "第二章：共生", "倾听彼此。"] },
        ko: { title: "귀뚜라미 모험기", author: "또 호아이", tag: "청춘", summary: "성장과 공감.", chapters: ["1장: 교훈", "깨달음.", "2장: 공존", "동행."] }
      }
    }
  ];

  const UI = {
    vi: { badge: "KỆ SÁCH ONLINE 11A6", title: "Kệ sách nhiều đầu sách & Đọc trực tuyến", search: "Tìm tên sách, tác giả...", all: "Tất cả", novel: "Tiểu thuyết", youth: "Tuổi thơ", history: "Lịch sử", heritage: "Di sản", read: "Đọc online", close: "Đóng", prev: "Trang trước", next: "Trang sau", fontA: "A+", fontS: "A-", count: (n) => `${n} đầu sách` },
    en: { badge: "11A6 ONLINE BOOKSHELF", title: "Multi-Book Shelf & Online Reader", search: "Search title or author...", all: "All", novel: "Novel", youth: "Youth", history: "History", heritage: "Heritage", read: "Read online", close: "Close", prev: "Prev", next: "Next", fontA: "A+", fontS: "A-", count: (n) => `${n} books` },
    zh: { badge: "11A6 在线书架", title: "多册书架与在线阅读", search: "搜索书名或作者...", all: "全部", novel: "小说", youth: "青春", history: "历史", heritage: "遗产", read: "在线阅读", close: "关闭", prev: "上一页", next: "下一页", fontA: "A+", fontS: "A-", count: (n) => `${n} 本书` },
    ko: { badge: "11A6 온라인 책장", title: "다권 책장 & 온라인 리더", search: "도서명·작가 검색...", all: "전체", novel: "소설", youth: "청춘", history: "역사", heritage: "유산", read: "온라인 읽기", close: "닫기", prev: "이전", next: "다음", fontA: "A+", fontS: "A-", count: (n) => `${n}권` }
  };

  let state = { cat: "all", q: "", activeId: null, page: 0, fontSize: 16 };

  const getLang = () => {
    const s = (localStorage.getItem("tusachso_11a6_lang") || "").toLowerCase();
    if (["vi", "en", "zh", "ko"].includes(s)) return s;
    const l = (document.documentElement.lang || "vi").toLowerCase();
    return l.startsWith("en") ? "en" : l.startsWith("zh") ? "zh" : l.startsWith("ko") ? "ko" : "vi";
  };

  const ensureStyle = () => {
    let st = document.getElementById("shelf-11a6-reader-style");
    if (!st) {
      st = document.createElement("style");
      st.id = "shelf-11a6-reader-style";
      document.head.appendChild(st);
    }
    st.textContent = "\n#shelf-11a6-multi{display:none;max-width:1180px;margin:28px auto 48px;padding:24px;border-radius:20px;background:#fff;box-shadow:0 12px 32px rgba(15,23,42,.08);border-top:5px solid #166534;font-family:\"Segoe UI\",system-ui,-apple-system,Arial,sans-serif}\n.s11-top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px}\n.s11-controls{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:20px}\n.s11-pill{border:1px solid #cbd5e1;background:#fff;color:#0f172a;padding:7px 14px;border-radius:999px;font-size:13px;font-weight:600;cursor:pointer;transition:.15s}\n.s11-pill:hover:not(:disabled){border-color:#166534}\n.s11-pill.active{background:#166534;color:#fff;border-color:#166534}\n.s11-pill:disabled{opacity:.45;cursor:not-allowed}\n.s11-search{padding:8px 15px;border-radius:999px;border:1px solid #cbd5e1;min-width:220px;font-size:13.5px;background:#fff;color:#0f172a}\n.s11-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}\n.s11-card{border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;background:#fafafa;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 4px 14px rgba(15,23,42,.04)}\n.s11-cover{aspect-ratio:3/4;width:100%;background:#f1f5f9;overflow:hidden}\n.s11-cover img{width:100%;height:100%;object-fit:cover;display:block}\n.s11-body{padding:14px;display:grid;gap:5px}\n.s11-btn{width:100%;border:0;border-radius:10px;padding:10px 12px;background:#166534;color:#fff;font-weight:600;font-size:13.5px;cursor:pointer}\n.s11-btn:hover{background:#15803d}\n\n.s11-modal{position:fixed;inset:0;background:rgba(15,23,42,.74);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:18px;z-index:99999}\n.s11-modal.open{display:flex}\n.s11-sheet{width:min(1040px,100%);max-height:90vh;overflow:auto;background:#241b14 !important;color:#f5ebd6 !important;border-radius:20px;padding:22px 24px;box-shadow:0 28px 70px rgba(0,0,0,.55);border:1px solid #6b5038}\n.s11-book-head{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;margin-bottom:14px}\n.s11-book-head h3{margin:0;color:#fff !important;font-family:\"Segoe UI\",Georgia,serif;font-size:21px;font-weight:700}\n.s11-book-head .sub{font-size:13px;color:#d6c7b2;margin-top:3px}\n.s11-sheet .s11-pill{background:#f5ebd6;color:#1f2937;border-color:#d6c79c}\n.s11-sheet .s11-pill.active{background:#166534;color:#fff;border-color:#166534}\n\n.s11-spread{display:grid;grid-template-columns:1fr 1fr;position:relative;border-radius:12px;overflow:hidden;box-shadow:0 16px 36px rgba(0,0,0,.38);background:linear-gradient(90deg,#e9dfc6 0%,#fcf8ee 46%,#cfc09b 50%,#fcf8ee 54%,#e9dfc6 100%)}\n.s11-spread::after{content:\"\";position:absolute;top:0;bottom:0;left:50%;width:26px;transform:translateX(-50%);background:linear-gradient(90deg,rgba(45,30,15,0),rgba(45,30,15,.24) 50%,rgba(45,30,15,0));pointer-events:none}\n.s11-page{padding:26px 32px;min-height:360px;display:flex;flex-direction:column;justify-content:space-between;color:#1c1917}\n.s11-page-left{border-right:1px solid rgba(120,83,24,.18)}\n.s11-page-label{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#785d3c;font-weight:700;margin-bottom:10px}\n.s11-chapter-title{font-family:\"Segoe UI\",Georgia,serif;font-size:1.15em;font-weight:700;color:#14532d;margin:0 0 12px;line-height:1.45}\n.s11-quote{font-style:italic;color:#44403c;border-left:3px solid #166534;padding-left:12px;margin:10px 0 14px;line-height:1.7}\n.s11-body-copy{font-family:\"Segoe UI\",Georgia,serif;line-height:1.9;color:#1c1917;margin:0;text-align:left}\n.s11-folio{font-size:12px;color:#6b6258;margin-top:18px;display:flex;justify-content:space-between;border-top:1px dashed rgba(120,83,24,.24);padding-top:10px}\n.s11-toc{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}\n.s11-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:16px}\n\n@media(max-width:980px){.s11-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:820px){\n  .s11-spread{grid-template-columns:1fr}\n  .s11-spread::after{display:none}\n  .s11-page-left{border-right:0;border-bottom:1px solid rgba(120,83,24,.18)}\n  .s11-page{min-height:220px;padding:20px}\n}\n@media(max-width:560px){.s11-grid{grid-template-columns:1fr}}\n";
  };

  const render = () => {
    const host = document.body;
    if (!host) return;
    ensureStyle();
    const lang = getLang();
    const u = UI[lang] || UI.vi;

    let box = document.getElementById("shelf-11a6-multi");
    if (!box) {
      box = document.createElement("section");
      box.id = "shelf-11a6-multi";
      const header = document.querySelector("header");
      if (header && header.parentNode === host) header.after(box);
      else host.appendChild(box);
    }

    const q = state.q.trim().toLowerCase();
    const filtered = BOOKS.filter((b) => {
      const d = b.i18n[lang] || b.i18n.vi;
      const matchCat = state.cat === "all" || b.category === state.cat;
      const matchQ = !q || `${d.title} ${d.author}`.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    box.style.display = window.__shelf11a6Active ? "block" : "none";
    box.innerHTML = `
      <div class="s11-top">
        <div>
          <div style="font-size:12px;font-weight:700;color:#166534;letter-spacing:.06em">${u.badge}</div>
          <h2 style="margin:4px 0 0;color:#0f172a">${u.title}</h2>
        </div>
        <span style="font-size:13px;color:#475569;font-weight:600">${u.count(filtered.length)}</span>
      </div>
      <div class="s11-controls">
        ${["all", "novel", "youth", "history", "heritage"].map((c) => `<button type="button" class="s11-pill ${state.cat === c ? "active" : ""}" data-cat="${c}">${u[c]}</button>`).join("")}
        <input class="s11-search" type="search" placeholder="${u.search}" value="${esc(state.q)}" />
      </div>
      <div class="s11-grid">
        ${filtered.map((b, idx) => {
          const d = b.i18n[lang] || b.i18n.vi;
          const fallback = makeArtCover(d.title, d.author, d.tag, idx);
          const exactAssets={"bach-dang-giang-phu":"assets/ebook/bach-dang-giang-phu.png","cam-ngot":"assets/ebook/cam-ngot.png","chi-pheo":"assets/ebook/chi-pheo.png","chuyen-con-meo":"assets/ebook/chuyen-con-meo.png","de-men":"assets/ebook/de-men.png","hai-dua-tre":"assets/ebook/hai-dua-tre.png","hoa-vang":"assets/ebook/hoa-vang.png","lao-hac":"assets/ebook/lao-hac.png","truyen-kieu":"assets/ebook/truyen-kieu.png","tuoi-tho-du-doi":"assets/ebook/tuoi-tho-du-doi.png"}; const realImg=(b.id==="gom-van-ninh"||b.id==="den-xa-tac")?"":(exactAssets[b.id]||"");
          return `
            <article class="s11-card">
              <div>
                <div class="s11-cover">
                  <img src="${realImg || fallback}" alt="${esc(d.title)}" onerror="this.onerror=null;this.src='${fallback}';" />
                </div>
                <div class="s11-body">
                  <span style="font-size:11.5px;font-weight:700;color:#166534">${esc(d.tag)}</span>
                  <strong style="font-size:15.5px;color:#0f172a">${esc(d.title)}</strong>
                  <span style="font-size:12px;color:#64748b">${esc(d.author)}</span>
                  <p style="margin:2px 0 0;font-size:13px;line-height:1.5;color:#334155">${esc(d.summary)}</p>
                </div>
              </div>
              <div style="padding:0 13px 13px"><button type="button" class="s11-btn" data-read="${b.id}">${u.read}</button></div>
            </article>
          `;
        }).join("")}
      </div>
    `;

    let modal = document.getElementById("shelf-11a6-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "shelf-11a6-modal";
      modal.className = "s11-modal";
      host.appendChild(modal);
    }

    const book = BOOKS.find((x) => x.id === state.activeId);
    if (book) {
      const d = book.i18n[lang] || book.i18n.vi;
      const pairs = [];
      for (let i = 0; i < d.chapters.length; i += 2) {
        pairs.push({ heading: d.chapters[i], body: d.chapters[i + 1] || "" });
      }
      const maxPage = Math.max(0, pairs.length - 1);
      state.page = Math.max(0, Math.min(state.page, maxPage));
      const cur = pairs[state.page];
      const leftFolio = state.page * 2 + 1;
      const rightFolio = state.page * 2 + 2;
      modal.classList.add("open");
      modal.innerHTML = `
        <div class="s11-sheet" style="font-size:${state.fontSize}px">
          <div class="s11-book-head">
            <div>
              <h3>${esc(d.title)}</h3>
              <div class="sub">${esc(d.author)} • ${esc(d.tag)}</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="s11-pill" data-font="-2">${u.fontS}</button>
              <button type="button" class="s11-pill" data-font="2">${u.fontA}</button>
              <button type="button" class="s11-pill" data-close="1">${u.close}</button>
            </div>
          </div>

          <div class="s11-spread">
            <div class="s11-page s11-page-left">
              <div>
                <div class="s11-page-label">${esc(d.title)}</div>
                <div class="s11-chapter-title">${esc(cur.heading)}</div>
                <div class="s11-quote">${esc(d.summary)}</div>
                <div class="s11-toc">
                  ${pairs.map((p, idx) => `<button type="button" class="s11-pill ${idx === state.page ? "active" : ""}" data-goto="${idx}">${idx + 1}</button>`).join("")}
                </div>
              </div>
              <div class="s11-folio"><span>${esc(d.author)}</span><span>tr. ${leftFolio}</span></div>
            </div>

            <div class="s11-page">
              <div>
                <div class="s11-page-label">Trang đọc</div>
                <p class="s11-body-copy">${esc(cur.body)}</p>
              </div>
              <div class="s11-folio"><span>${state.page + 1} / ${maxPage + 1}</span><span>tr. ${rightFolio}</span></div>
            </div>
          </div>

          <div class="s11-bar">
            <button type="button" class="s11-pill" data-page="-1" ${state.page <= 0 ? "disabled" : ""}>${u.prev}</button>
            <span style="font-size:13px;color:#e7e5e4">${state.page + 1} / ${maxPage + 1}</span>
            <button type="button" class="s11-pill" data-page="1" ${state.page >= maxPage ? "disabled" : ""}>${u.next}</button>
          </div>
        </div>
      `;
    } else {
      modal.classList.remove("open");
    }
  };

  
  const playFlip = () => {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const buf = ctx.createBuffer(1, ctx.sampleRate * 0.06, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.45));
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1800;
      src.connect(filter).connect(ctx.destination);
      src.start();
    } catch (_) {}
  };
  window.__shelf11a6_flip_fx = playFlip;
  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("shelf-11a6-modal");
    if (!modal || !modal.classList.contains("open")) return;
    if (e.key === "ArrowRight") { modal.querySelector('[data-page="1"]')?.click(); playFlip(); }
    if (e.key === "ArrowLeft") { modal.querySelector('[data-page="-1"]')?.click(); playFlip(); }
    if (e.key === "Escape") { modal.querySelector('[data-close]')?.click(); }
  });
  
  window.__renderShelf11A6 = render;

  document.addEventListener("click", (e) => {
    const catBtn = e.target.closest("[data-cat]");
    if (catBtn) { state.cat = catBtn.dataset.cat; render(); return; }
    const readBtn = e.target.closest("[data-read]");
    if (readBtn) { state.activeId = readBtn.dataset.read; state.page = 0; render(); return; }
    const gotoBtn = e.target.closest("[data-goto]");
    if (gotoBtn) { state.page = Number(gotoBtn.dataset.goto); render(); return; }
    const fontBtn = e.target.closest("[data-font]");
    if (fontBtn) { state.fontSize = Math.max(14, Math.min(22, state.fontSize + Number(fontBtn.dataset.font))); render(); return; }
    const pageBtn = e.target.closest("[data-page]");
    if (pageBtn) { state.page += Number(pageBtn.dataset.page); render(); return; }
    if (e.target.closest("[data-close]") || e.target.id === "shelf-11a6-modal") { state.activeId = null; render(); return; }
    if (e.target.closest("button, a")) setTimeout(render, 120);
  });

  document.addEventListener("input", (e) => {
    if (e.target.classList.contains("s11-search")) {
      state.q = e.target.value;
      render();
      const inp = document.querySelector(".s11-search");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    }
  });

  window.addEventListener("shelf11a6:toggle", () => render());
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(render, 150));
  else setTimeout(render, 150);
})();
