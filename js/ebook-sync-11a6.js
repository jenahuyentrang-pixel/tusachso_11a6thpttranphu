
(() => {
  if (!document.getElementById("tusachso-font-fix")) {
    const st = document.createElement("style");
    st.id = "tusachso-font-fix";
    st.textContent = "\n/* Ép font tiếng Việt + CJK đồng bộ, sửa lỗi lệch dấu */\nhtml, body, button, input, select, textarea, h1, h2, h3, h4, h5, h6, p, span, a, div {\n  font-family: \"Be Vietnam Pro\", \"Noto Sans KR\", \"Noto Sans SC\", \"Segoe UI\", Arial, sans-serif !important;\n  font-synthesis-weight: none;\n  text-rendering: optimizeLegibility;\n}\n#shelf-11a6-multi, #shelf-11a6-multi * {\n  font-family: \"Be Vietnam Pro\", \"Noto Sans KR\", \"Noto Sans SC\", \"Segoe UI\", Arial, sans-serif !important;\n}\n.s11-sheet, .s11-spread, .s11-page, .s11-chapter-title, .s11-body-copy, .s11-quote {\n  font-family: \"Be Vietnam Pro\", \"Noto Sans KR\", \"Noto Sans SC\", Georgia, serif !important;\n  letter-spacing: 0 !important;\n}\n";
    document.head.appendChild(st);
  }
})();


(() => {
  const href = "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23166534%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23db2777%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2232%22%20r%3D%2230%22%20fill%3D%22url(%23g)%22%2F%3E%3Cpath%20d%3D%22M18%2022h11c2.2%200%204%201.8%204%204v18c-2.5-2-5.5-3-9-3h-6zm28%200H35c-2.2%200-4%201.8-4%204v18c2.5-2%205.5-3%209-3h6z%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E";
  let link = document.querySelector('link[rel~="icon"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.id = "tusachso-favicon";
  link.type = "image/svg+xml";
  link.href = href;
})();

(() => {
  const MAP = [
    { keys: ["cam ngot", "cay-cam-ngot"], src: "assets/ebook/cam-ngot.png", id: "cam-ngot" },
    { keys: ["hoa vang", "hoa-vang"], src: "assets/ebook/hoa-vang.png", id: "hoa-vang" },
    { keys: ["tuoi tho du", "tuoi-tho-du-doi"], src: "assets/ebook/tuoi-tho-du-doi.png", id: "tuoi-tho-du-doi" }
  ];
  const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const fixDoc = (doc) => {
    if (!doc || !doc.body) return;
    doc.querySelectorAll("img").forEach((img) => {
      const raw = img.getAttribute("src") || "";
      if (raw.includes("assets/ebook/assets/ebook/")) {
        img.src = raw.replace(/(?:assets\/ebook\/)+/g, "assets/ebook/");
      }
      const keySrc = norm(raw + " " + (img.getAttribute("alt") || ""));
      const hit = MAP.find((m) => m.keys.some((k) => keySrc.includes(k)));
      if (hit && img.getAttribute("src") !== hit.src) {
        img.src = hit.src;
      }
      img.style.aspectRatio = "3/4";
      img.style.objectFit = "cover";
      img.style.borderRadius = "12px";
      img.style.display = "block";
    });

    doc.querySelectorAll("div, figure, aside, span, p").forEach((el) => {
      const raw = (el.textContent || "").trim();
      const t = norm(raw);
      if (!t.includes("bia sach")) return;
      const hit = MAP.find((m) => m.keys.some((k) => t.includes(k)));
      if (!hit) return;
      if ([...el.children].some((ch) => norm(ch.textContent || "").includes("bia sach"))) return;

      if (el.dataset.syncDone !== hit.id) {
        el.dataset.syncDone = hit.id;
        el.innerHTML = `<img src="${hit.src}" alt="${raw}" style="width:100%;height:100%;min-height:240px;aspect-ratio:3/4;object-fit:cover;border-radius:12px;display:block;" />`;
        el.style.background = "transparent";
        el.style.padding = "0";
        el.style.color = "transparent";
      }

      const card = el.parentElement;
      if (card && !card.querySelector("[data-open-spread]")) {
        const btn = doc.createElement("button");
        btn.type = "button";
        btn.textContent = "Đọc sách đôi";
        btn.dataset.openSpread = hit.id;
        btn.style.cssText = "margin:8px 0 6px;border:0;border-radius:999px;padding:7px 14px;background:#166534;color:#fff;font-weight:600;cursor:pointer;";
        btn.addEventListener("click", () => {
          const topW = window.parent || window;
          if (typeof topW.__renderShelf11A6 === "function") {
            topW.__shelf11a6Active = true;
            topW.document.body.classList.add("shelf-11a6-open");
            topW.__renderShelf11A6();
            topW.document.querySelector(`[data-read="${hit.id}"]`)?.click();
          }
        });
        el.insertAdjacentElement("afterend", btn);
      }
    });

    doc.querySelectorAll("iframe").forEach((fr) => {
      try { fixDoc(fr.contentDocument); } catch (_) {}
    });
  };

  const run = () => fixDoc(document);
  setInterval(run, 400);
  window.addEventListener("load", run);
  document.addEventListener("click", () => setTimeout(run, 150));
})();
