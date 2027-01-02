(() => {
  const VIDEO_SRC = "assets/video-ai-giai-nhat.mp4";
  const ART_SRC = "assets/tranh-quang-ninh.jpg";

  const I18N = {
    vi: {
      kicker: "COLLECTION 03 · 11A6 THPT TRẦN PHÚ",
      title: "Không gian di sản & trang sách 11A6",
      artTitle: "Tranh: Khát vọng bên bờ di sản",
      artAnalysis: [
        "Bức tranh mang tên “Khát vọng bên bờ di sản” của chúng em là lời gửi gắm về một Quảng Ninh đang chuyển mình mạnh mẽ trên nền tảng những giá trị di sản giàu có. Hình ảnh Vịnh Hạ Long ở vị trí trung tâm - nơi được UNESCO công nhận là Di sản Thiên nhiên Thế giới, cùng những biểu tượng như Bảo tàng Quảng Ninh, chùa Đồng của Yên Tử đại diện cho kho tàng di sản thiên nhiên, văn hóa đã làm nên bản sắc riêng của vùng đất này.",
        "Thế nhưng, một địa phương không thể phát triển mạnh mẽ nếu chỉ dừng lại ở việc bảo tồn di sản, mà còn phải biết phát huy những tiềm năng sẵn có, bắt nhịp với thời đại thông qua công nghiệp hóa, hiện đại hóa, phát triển đô thị và du lịch. Đó cũng chính là ý nghĩa của từ \"Khát vọng\" trong tiêu đề, đồng thời là mục tiêu của Quảng Ninh sau khi trở thành thành phố trực thuộc Trung ương.",
        "Và trên hành trình ấy, không thể thiếu sự chung sức của tất cả người dân, từ thế hệ đi trước đến những mầm non tương lai và bất kể họ là ai, làm ngành nghề nào, mọi sự đóng góp đều đã tạo nên một Thành phố Quảng Ninh giàu đẹp - văn minh - hiện đại như ngày hôm nay!"
      ],
      videoTitle: "Video AI đạt giải nhất",
      coverFallback: "Bìa sách",
      footer: "Tủ sách số 11A6 · Trường THPT Trần Phú · Móng Cái, Quảng Ninh"
    },
    en: {
      kicker: "COLLECTION 03 · 11A6 TRAN PHU HIGH SCHOOL",
      title: "Heritage Space & 11A6 Reading Shelf",
      artTitle: "Painting: Aspiration by the Heritage Shore",
      artAnalysis: [
        "Our painting “Aspiration by the Heritage Shore” sends a message about Quang Ninh transforming on the foundation of rich heritage values—centered on Ha Long Bay, Quang Ninh Museum, and Yen Tu Dong Pagoda.",
        "Beyond preservation, sustainable growth comes from modernization, urban development, and tourism—the core meaning of “Aspiration” as Quang Ninh advances as a centrally governed city.",
        "This journey relies on every citizen, from predecessors to younger generations across all professions, shaping a prosperous, civilized, and modern Quang Ninh."
      ],
      videoTitle: "First-Prize AI Video",
      coverFallback: "Book Cover",
      footer: "11A6 Digital Library · Tran Phu High School · Mong Cai, Quang Ninh"
    },
    zh: {
      kicker: "COLLECTION 03 · 陈富高中 11A6",
      title: "遗产空间与 11A6 书架",
      artTitle: "画作：《遗产海岸的渴望》",
      artAnalysis: [
        "画作《遗产海岸的渴望》展现了广宁在丰富遗产基础上的转型，以世界自然遗产下龙湾为核心，融合广宁博物馆与安子铜寺等文化符号。",
        "在保护之外，通过工业化、现代化、城市与旅游发展激发潜力，正是“渴望”二字所承载的方向。",
        "从前辈到新一代，各行各业人员的共同努力，成就了如今繁荣、文明、现代的广宁。"
      ],
      videoTitle: "AI 一等奖视频",
      coverFallback: "书籍封面",
      footer: "11A6 数字图书馆 · 陈富高中 · 芒街，广宁"
    },
    ko: {
      kicker: "COLLECTION 03 · 쩐푸 고등학교 11A6",
      title: "유산 공간 & 11A6 북셸프",
      artTitle: "그림: 유산 해변의 열망",
      artAnalysis: [
        "《유산 해변의 열망》은 하롱베이를 중심으로 광닌박물관과 옌투 동사 등 자연·문화 유산 위에 새롭게 도약하는 광닌을 담았습니다.",
        "보존을 넘어 산업화·현대화·관광 발전을 결합하는 것이 중앙직할시로 나아가는 ‘열망’의 의미입니다.",
        "선배 세대부터 미래 세대까지 모든 시민의 힘이 오늘의 풍요롭고 현대적인 광닌을 만들었습니다."
      ],
      videoTitle: "AI 대상 영상",
      coverFallback: "책 표지",
      footer: "11A6 디지털 도서관 · 쩐푸 고등학교 · 몽까이, 광닌"
    }
  };

  const BOOKS = [
    {
      cover: "assets/ebook/cam-ngot.png",
      i18n: {
        vi: {
          title: "Cây cam ngọt của tôi",
          authorLine: "Người viết: Nguyễn Phạm Yến Nhi · Tác giả: José Mauro de Vasconcelos",
          paragraphs: [
            "Tuổi thơ vốn dĩ phải là miền kí ức trong trẻo, nơi được dệt nên bằng tình yêu thương và sự chở che của gia đình, thế nhưng không phải tuổi thơ nào cũng được nuôi dưỡng bằng những điều dịu dàng như thế. Trong “Cây cam ngọt của tôi”, nhà văn José Mauro de Vasconcelos đã đưa người đọc đến với thế giới của Zezé - một cậu bé 5 tuổi, sinh ra trong một gia đình đông con, nghèo khó, có người cha thất nghiệp và người mẹ vất vả mưu sinh. Giữa những nóng giận và áp lực mưu sinh của người lớn, em phải mang những tổn thương vượt quá tuổi non nớt. Nhưng Zezé đặc biệt là một đứa trẻ thông minh, nhạy cảm, giàu trí tưởng tượng nhưng đôi khi cậu nghịch ngớm đến mức người lớn chỉ nhìn thấy phần gây rắc rối của cậu. Sau khi chuyển đến ngôi nhà mới, Zezé đã tìm thấy người bạn tâm giao là cây cam nhỏ sau nhà tên Minguinho để giãi bày tâm sự thầm kín nhất, rồi tìm thấy ở ông Bồ nơi một tình yêu thương chân thành, dịu dàng và không phán xét. Nếu cây cam nhỏ là nơi trú ngụ của trí tưởng tượng thì ông Bồ chính là minh chứng cho sức mạnh của tình người, giúp cậu bé lần đầu hiểu thế nào là được yêu thương. Rồi cả hai nơi trú ẩn đấy đều biến mất, buộc cậu phải bước ra khỏi nỗi đau. “Cây cam ngọt của tôi” không chỉ là một câu chuyện buồn của trẻ em mà nó còn nói về sức mạnh của trí tưởng tượng mà nó còn nhắc người lớn về một điều quan trọng hơn: đừng bắt trẻ em phải dùng trí tưởng tượng để bù đắp cho sự thiếu vắng yêu thương ngoài đời thật. Khép lại trang sách, tôi vẫn day dứt trước một tuổi thơ đã phải đi qua quá nhiều mất mát, nhưng cũng tìm thấy niềm tin vào những điều tử tế mà con người có thể trao cho nhau. Bởi sau tất cả, điều làm nên ý nghĩa của một cuộc đời không chỉ là những gì ta đã trải qua, mà còn là tình yêu thương ta từng nhận được và trao đi."
          ]
        },
        en: {
          title: "My Sweet Orange Tree",
          authorLine: "Reviewer: Nguyen Pham Yen Nhi · Author: Jose Mauro de Vasconcelos",
          paragraphs: [
            "Childhood should be a bright memory woven with family care, yet not every child experiences such gentleness. In My Sweet Orange Tree, five-year-old Zeze grows up in a struggling household, finding comfort in a small orange tree named Minguinho and unconditional warmth in Portuga. When both sanctuaries fade, he faces grief—leaving a poignant reminder that imagination should never have to substitute for real-world affection, while human kindness still gives life meaning."
          ]
        },
        zh: {
          title: "《我亲爱的甜橙树》",
          authorLine: "书评：阮范燕 Nhi · 作者：若泽·毛罗·德·瓦斯康塞洛斯",
          paragraphs: [
            "童年本应是充满爱与守护的记忆，但五岁的泽泽却在贫困与压力中承受着超出年龄的伤痛。屋后的小甜橙树“明吉尼奥”与温柔的老葡成了他的慰藉；当庇护消逝，痛楚随之而来。作品不仅展现想象力的力量，更提醒成年人：别让孩子用幻想去填补现实中爱的缺失，而人与人之间传递的善意终将赋予生命意义。"
          ]
        },
        ko: {
          title: "나의 라임 오렌지나무",
          authorLine: "서평: 응우옌 팜 옌 니 · 작가: 호제 마우루 지 바스콘셀루스",
          paragraphs: [
            "어린 시절은 사랑과 보호로 채워져야 하지만, 다섯 살 제제는 가난과 어른들의 상처 속에서 이른 아픔을 겪습니다. 뒤뜰의 어린 오렌지나무 ‘밍기뉴’와 따뜻한 뽀르뚜까는 제제에게 유일한 안식처였으며, 그마저 떠나보낸 뒤에도 남는 것은 상상이 대신할 수 없는 현실의 사랑과 서로 건네는 다정함의 가치입니다."
          ]
        }
      }
    },
    {
      cover: "assets/ebook/hoa-vang.png",
      i18n: {
        vi: {
          title: "Tôi thấy hoa vàng trên cỏ xanh",
          authorLine: "Người viết: Bùi Quỳnh Anh · Tác giả: Nguyễn Nhật Ánh",
          paragraphs: [
            "Nếu có một cuốn sách khiến tôi muốn sống chậm lại để cảm nhận những điều bình dị xung quanh, thì đó chính là “Tôi thấy hoa vàng trên cỏ xanh” của nhà văn Nguyễn Nhật Ánh. Cuốn sách đã đưa tôi đến với một miền quê nghèo miền Trung, nơi có những đứa trẻ hồn nhiên với những trò nghịch ngợm tuổi thơ và cả những câu chuyện giản dị mà đáng nhớ.",
            "Cuốn sách xoay quanh cuộc sống của hai anh em Thiều và Tường với những vui buồn, giận hờn và cả những rung động đầu đời. Điều khiến tôi ấn tượng nhất không phải là một câu chuyện quá đặc biệt hay những tình tiết bất ngờ, mà chính là cách tác giả kể về tuổi thơ chân thật đến mức khiến người đọc có cảm giác như đang nhìn thấy một phần kí ức của mình trong đó. Đặc biệt, tình cảm trong sáng, giàu lòng yêu thương của Tường khiến tôi vô cùng xúc động. Qua từng trang sách, tôi nhận ra rằng tình thân, sự bao dung và lòng tốt đôi khi được thể hiện từ những điều nhỏ bé, giản dị nhất.",
            "Sau khi đọc xong, tôi cảm thấy vừa vui, vừa có chút tiếc nuối và bâng khuâng. Cuốn sách khiến tôi trân trọng hơn những ngày tháng tuổi thơ, những người thân yêu và cả những điều bình thường mà đôi khi mình vô tình bỏ quên. Với tôi, “Tôi thấy hoa vàng trên cỏ xanh” không chỉ là một cuốn sách hay mà còn là một khoảng trời kí ức thật đẹp."
          ]
        },
        en: {
          title: "Yellow Flowers on the Green Grass",
          authorLine: "Reviewer: Bui Quynh Anh · Author: Nguyen Nhat Anh",
          paragraphs: [
            "This novel invites readers to slow down and revisit a humble central Vietnamese village through the everyday joys, quarrels, and early emotions of brothers Thieu and Tuong.",
            "Its strength lies in sincerity rather than shock twists—especially Tuong's pure affection, which shows how family bonds and forgiveness live in small gestures.",
            "Closing the book leaves a bittersweet warmth that makes ordinary childhood moments and loved ones feel even more precious."
          ]
        },
        zh: {
          title: "《绿草地上看见黄花》",
          authorLine: "书评：裴琼英 · 作者：阮日映",
          paragraphs: [
            "这部作品让人放慢脚步，回到越南中部质朴的乡村，见证蒂乌与祥两兄弟在玩闹、争执与初萌情愫中的成长。",
            "打动人心的并非戏剧反转，而是近乎真实记忆的叙事——尤其是祥清澈深沉的友爱，让人体味亲情与包容。",
            "合上书页时既有欢喜也有怅惘，让人更珍惜平凡日常与身边之人。"
          ]
        },
        ko: {
          title: "푸른 잔디 위 노란 꽃을 보았어",
          authorLine: "서평: 부이 퀸 아인 · 작가: 응우옌 냣 아인",
          paragraphs: [
            "베트남 중부의 소박한 마을을 배경으로 티에우와 뜨엉 형제의 다툼, 우정, 첫 설렘을 잔잔하게 담아내며 걸음을 늦추게 합니다.",
            "극적인 반전보다 자신의 기억을 꺼내 보는 듯한 진실함이 깊고, 뜨엉의 순수한 마음은 가족애와 관용의 의미를 일깨웁니다.",
            "책을 덮고 나면 아련한 여운과 함께 일상의 소중함이 더 선명해집니다."
          ]
        }
      }
    },
    {
      cover: "assets/ebook/tuoi-tho-du-doi.png",
      i18n: {
        vi: {
          title: "Tuổi thơ dữ dội",
          authorLine: "Người viết: Trần Yến Chi · Tác giả: Phùng Quán",
          paragraphs: [
            "Đã bao giờ bạn tìm thấy một tác phẩm kháng chiến chạm đến sự rung động tột cùng của trái tim mình hay chưa? Với tôi, “Tuổi thơ dữ dội” sẽ là tác phẩm tôi nhắc tới đầu tiên khi được hỏi những câu như vậy. Đây không phải lần đầu tôi đọc một cuốn sách về chiến tranh, nhưng chỉ có “Tuổi thơ dữ dội” mới là tác phẩm tôi thật sự đọc và chiêm nghiệm.",
            "Được giới thiệu là một tiểu thuyết dài tám phần xuất bản năm 1988 của nhà văn Phùng Quán, nội dung xoay quanh cuộc sống chiến đấu và sự hy sinh của những thiếu niên 13, 14 tuổi trong hàng ngũ Đội thiếu niên trinh sát của trung đoàn Trần Cao Vân.",
            "Trong truyện, tôi đặc biệt ấn tượng với các nhân vật: Mừng, Lượm - sứt, Quỳnh sơn ca, Tư - dát và Thúi. Dẫu mỗi đứa trẻ mang một dáng vẻ, một tính cách và một câu chuyện riêng, nhưng tất cả đều gặp nhau ở tình yêu quê hương, lòng dũng cảm và sự kiên cường vượt lên trên tuổi tác. Những đứa trẻ đáng lẽ phải được lớn lên trong vòng tay gia đình, được vô tư với những trò chơi tuổi nhỏ, lại phải trưởng thành giữa bom đạn và mất mát. Khi nhìn lại cuộc sống của bản thân tôi hiện tại, sự no ấm và đủ đầy lại khiến tôi càng khâm phục và mến mộ các em hơn, những người anh hùng trẻ tuổi."
          ]
        },
        en: {
          title: "Fierce Childhood",
          authorLine: "Reviewer: Tran Yen Chi · Author: Phung Quan",
          paragraphs: [
            "Among war literature, Fierce Childhood stands out for its emotional weight—portraying thirteen- and fourteen-year-old scouts of the Tran Cao Van Regiment.",
            "Characters like Mung, Luom-sut, Quynh son ca, Tu-dat, and Thui each carry distinct traits while sharing fierce devotion to their homeland.",
            "Reading it alongside today's peace deepens gratitude and admiration for those young heroes who grew up amid fire and loss."
          ]
        },
        zh: {
          title: "《峥嵘童年》",
          authorLine: "书评：陈燕芝 · 作者：冯贯",
          paragraphs: [
            "在战争题材作品中，《峥嵘童年》以深沉的震撼力刻画了陈高云团侦察少年队十三四岁队员的战斗与牺牲。",
            "明、缺嘴良、云雀琼、胆小四、臭仔等形象各有风骨，却同样凝聚着对家乡的热爱与超越年龄的坚毅。",
            "对照当下的安稳生活，更让人对这群年少英雄心生敬佩。"
          ]
        },
        ko: {
          title: "거친 어린 시절",
          authorLine: "서평: 쩐 옌 찌 · 작가: 풍 꽌",
          paragraphs: [
            "전쟁 문학 가운데서도 쩐까오번 연대 정찰 소년단 13~14세 아이들의 투쟁과 희생을 묵직하게 그려낸 작품입니다.",
            "믕, 름, 뀐, 뜨, 투이 등 각기 다른 개성을 지닌 아이들이 나이를 뛰어넘는 용기와 조국애로 하나가 됩니다.",
            "오늘날의 평온한 일상을 돌아볼수록 어린 영웅들을 향한 존경이 깊어집니다."
          ]
        }
      }
    }
  ];

  let lockedLang = null;

  const detectLang = () => {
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
    if (lockedLang) return lockedLang;
    const saved = (localStorage.getItem("tusachso_11a6_lang") || "").toLowerCase();
    if (["vi", "en", "zh", "ko"].includes(saved)) return saved;
    const l = (document.documentElement.lang || "vi").toLowerCase();
    return l.startsWith("en") ? "en" : l.startsWith("zh") ? "zh" : l.startsWith("ko") ? "ko" : "vi";
  };

  const ensureStyles = () => {
    if (document.getElementById("ebook-showcase-style")) return;
    const style = document.createElement("style");
    style.id = "ebook-showcase-style";
    style.textContent = `
      [data-legacy-hidden="1"] { display: none !important; }
      #ebook-showcase { display: grid; gap: 20px; margin-top: 24px; max-width: 980px; margin-left: auto; margin-right: auto; }
      .ebook-card { background: #fff; border-radius: 18px; padding: 22px; box-shadow: 0 8px 28px rgba(15, 23, 42, .06); }
      .book-card { display: grid; grid-template-columns: 220px 1fr; gap: 22px; align-items: start; background: #fff; border-radius: 18px; padding: 22px; box-shadow: 0 8px 28px rgba(15, 23, 42, .06); border-left: 5px solid #f472b6; }
      .book-cover-wrap { width: 100%; aspect-ratio: 2 / 3; border-radius: 12px; overflow: hidden; background: #fdf2f8; display: flex; align-items: center; justify-content: center; border: 1px solid #fbcfe8; }
      .book-cover-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .book-cover-fallback { padding: 14px; text-align: center; font-size: 13px; color: #9d174d; font-weight: 600; }
      .book-title { margin: 0; font-size: 24px; line-height: 1.25; color: #1e1b4b; }
      .book-author { margin: 6px 0 14px; font-size: 13.5px; color: #64748b; font-weight: 500; }
      .book-body p { margin: 0 0 12px; line-height: 1.75; color: #1f2937; }
      .book-body p:last-child { margin-bottom: 0; }
      .ebook-footer-11a6 { text-align: center; padding: 18px 16px; border-radius: 16px; background: #1e1b4b; color: #fff; font-size: 13.5px; letter-spacing: .04em; }
      @media (max-width: 768px) {
        .book-card { grid-template-columns: 1fr; }
        .book-cover-wrap { max-width: 240px; margin: 0 auto; }
        .book-title { font-size: 21px; }
      }
    `;
    document.head.appendChild(style);
  };

  const findEbookContainer = () => {
    const markers = ["E-book & QR", "电子书与二维码", "전자책 & QR", "E-book", "QR", "Em vẽ thành phố Quảng Ninh", "Mã QR"];
    const candidates = [...document.querySelectorAll("section, [role='tabpanel'], .tab-pane, div")].filter((el) => {
      if (el.id === "ebook-showcase" || el.closest("#ebook-showcase")) return false;
      const t = el.textContent || "";
      return markers.some((m) => t.includes(m)) && !!el.querySelector("input");
    });
    candidates.sort((a, b) => (a.textContent || "").length - (b.textContent || "").length);
    return candidates[0] || null;
  };

  const hideLegacyInputs = (container) => {
    [...container.querySelectorAll("input")].forEach((inp) => {
      const box = inp.closest("form, article, .card, div");
      if (!box || box === container || box.id === "ebook-showcase" || box.closest("#ebook-showcase")) return;
      if (box.querySelector("#ebook-showcase")) return;
      if (box.getAttribute("data-legacy-hidden") !== "1") {
        box.setAttribute("data-legacy-hidden", "1");
      }
    });
  };

  const createShowcase = () => {
    const wrapper = document.createElement("div");
    wrapper.id = "ebook-showcase";

    const header = document.createElement("div");
    header.className = "ebook-card";
    const kicker = document.createElement("div");
    kicker.dataset.slot = "kicker";
    kicker.style.cssText = "font-size:12px;letter-spacing:.08em;font-weight:700;opacity:.7";
    const h2 = document.createElement("h2");
    h2.dataset.slot = "title";
    h2.style.cssText = "margin:6px 0 0";
    header.append(kicker, h2);

    const art = document.createElement("article");
    art.className = "ebook-card";
    const artH3 = document.createElement("h3");
    artH3.dataset.slot = "artTitle";
    artH3.style.cssText = "margin:0 0 12px;font-size:22px";
    const artImg = document.createElement("img");
    artImg.src = ART_SRC;
    artImg.style.cssText = "width:100%;max-height:640px;object-fit:contain;border-radius:14px;display:block;background:#f8fafc";
    const artAnalysisWrap = document.createElement("div");
    artAnalysisWrap.dataset.slot = "artAnalysis";
    art.append(artH3, artImg, artAnalysisWrap);

    const vidCard = document.createElement("article");
    vidCard.className = "ebook-card";
    const vidH3 = document.createElement("h3");
    vidH3.dataset.slot = "videoTitle";
    vidH3.style.cssText = "margin:0 0 12px;font-size:22px";
    const vid = document.createElement("video");
    vid.controls = true;
    vid.preload = "metadata";
    vid.style.cssText = "width:100%;aspect-ratio:16/9;border-radius:14px;background:#000;display:block";
    const src = document.createElement("source");
    src.src = VIDEO_SRC;
    src.type = "video/mp4";
    vid.appendChild(src);
    vidCard.append(vidH3, vid);

    wrapper.append(header, art, vidCard);

    BOOKS.forEach((b, idx) => {
      const card = document.createElement("article");
      card.className = "book-card";
      card.dataset.bookIndex = String(idx);

      const coverWrap = document.createElement("div");
      coverWrap.className = "book-cover-wrap";
      const img = document.createElement("img");
      img.src = b.cover;
      const fb = document.createElement("div");
      fb.className = "book-cover-fallback";
      fb.style.display = "none";
      img.addEventListener("error", () => { img.style.display = "none"; fb.style.display = "block"; });
      coverWrap.append(img, fb);

      const body = document.createElement("div");
      body.className = "book-body";
      const bt = document.createElement("h3");
      bt.className = "book-title";
      bt.dataset.slot = "bookTitle";
      const ba = document.createElement("div");
      ba.className = "book-author";
      ba.dataset.slot = "bookAuthor";
      const paras = document.createElement("div");
      paras.dataset.slot = "bookParas";
      body.append(bt, ba, paras);

      card.append(coverWrap, body);
      wrapper.appendChild(card);
    });

    const footer = document.createElement("footer");
    footer.className = "ebook-footer-11a6";
    footer.dataset.slot = "footer";
    wrapper.appendChild(footer);

    return wrapper;
  };

  const applyLang = (wrapper, lang) => {
    if (wrapper.dataset.lang === lang) return;
    const t = I18N[lang] || I18N.vi;
    wrapper.dataset.lang = lang;
    wrapper.querySelector('[data-slot="kicker"]').textContent = t.kicker;
    wrapper.querySelector('[data-slot="title"]').textContent = t.title;
    wrapper.querySelector('[data-slot="artTitle"]').textContent = t.artTitle;
    wrapper.querySelector('img[src="' + ART_SRC + '"]').alt = t.artTitle;
    const wrap = wrapper.querySelector('[data-slot="artAnalysis"]');
    wrap.replaceChildren(...t.artAnalysis.map((pText) => {
      const p = document.createElement("p");
      p.style.cssText = "margin:12px 0 0;line-height:1.75;color:#334155";
      p.textContent = pText;
      return p;
    }));
    wrapper.querySelector('[data-slot="videoTitle"]').textContent = t.videoTitle;

    wrapper.querySelectorAll(".book-card").forEach((card, idx) => {
      const book = BOOKS[idx];
      if (!book) return;
      const b = book.i18n[lang] || book.i18n.vi;
      const img = card.querySelector(".book-cover-wrap img");
      const fb = card.querySelector(".book-cover-wrap .book-cover-fallback");
      img.alt = t.coverFallback + " - " + b.title;
      fb.textContent = t.coverFallback + " - " + b.title;
      card.querySelector('[data-slot="bookTitle"]').textContent = b.title;
      card.querySelector('[data-slot="bookAuthor"]').textContent = b.authorLine;
      const pWrap = card.querySelector('[data-slot="bookParas"]');
      pWrap.replaceChildren(...b.paragraphs.map((pText) => {
        const p = document.createElement("p");
        p.textContent = pText;
        return p;
      }));
    });

    wrapper.querySelector('[data-slot="footer"]').textContent = t.footer;
  };

  let observer = null;
  let timer = null;
  let lastLang = null;

  const sync = (force = false) => {
    if (observer) observer.disconnect();
    try {
      ensureStyles();
      const container = findEbookContainer();
      let wrapper = document.getElementById("ebook-showcase");
      if (!container) {
        if (wrapper && wrapper.style.display !== "none") wrapper.style.display = "none";
        return;
      }
      hideLegacyInputs(container);
      if (!wrapper) wrapper = createShowcase();
      if (wrapper.parentElement !== container) container.appendChild(wrapper);
      if (wrapper.style.display !== "grid") wrapper.style.display = "grid";

      const lang = detectLang();
      if (force || lang !== lastLang || wrapper.dataset.lang !== lang) {
        applyLang(wrapper, lang);
        lastLang = lang;
      }
    } finally {
      if (observer) {
        observer.observe(document.body || document.documentElement, { childList: true, subtree: true });
      }
    }
  };

  const scheduleSync = (force = false) => {
    clearTimeout(timer);
    timer = setTimeout(() => sync(force), 300);
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button, a");
    if (btn) {
      const txt = (btn.textContent || "").trim().toUpperCase();
      if (txt === "EN") lockedLang = "en";
      else if (txt === "中文") lockedLang = "zh";
      else if (txt === "한국어") lockedLang = "ko";
      else if (txt === "VI") lockedLang = "vi";
    }
    scheduleSync(true);
  });

  window.addEventListener("hashchange", () => scheduleSync(true));
  observer = new MutationObserver((mutations) => {
    const onlyMine = mutations.every((m) => {
      const target = m.target instanceof Element ? m.target : m.target?.parentElement;
      return target && (target.closest("#ebook-showcase") || target.hasAttribute("data-legacy-hidden"));
    });
    if (onlyMine) return;
    scheduleSync(false);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(() => sync(true), 200));
  } else {
    setTimeout(() => sync(true), 200);
  }
})();
