(() => {
  const LABELS = { vi: "Kệ sách", en: "Bookshelf", zh: "书架", ko: "책장" };
  let shelfActive = false;

  const getLang = () => {
    const s = (localStorage.getItem("tusachso_11a6_lang") || "").toLowerCase();
    if (["vi", "en", "zh", "ko"].includes(s)) return s;
    const l = (document.documentElement.lang || "vi").toLowerCase();
    return l.startsWith("en") ? "en" : l.startsWith("zh") ? "zh" : l.startsWith("ko") ? "ko" : "vi";
  };

  const ensureStyle = () => {
    let st = document.getElementById("nav-shelf-11a6-mode");
    if (!st) {
      st = document.createElement("style");
      st.id = "nav-shelf-11a6-mode";
      document.head.appendChild(st);
    }
    st.textContent = `
      body.shelf-11a6-open #shelf-11a6-multi {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        position: relative !important;
        z-index: 20 !important;
      }
      body.shelf-11a6-open #shelf-11a6-multi ~ * {
        display: none !important;
      }
    `;
  };

  const setActiveButton = (open) => {
    const btn = document.getElementById("nav-shelf-11a6");
    if (!btn) return;
    btn.classList.toggle("active", open);
    btn.setAttribute("aria-pressed", open ? "true" : "false");
    btn.style.background = open ? "#f472b6" : "transparent";
    btn.style.color = open ? "#1e1b4b" : "inherit";
    btn.style.fontWeight = open ? "700" : "";
  };

  const placeShelfRightAfterHeader = () => {
    const shelf = document.getElementById("shelf-11a6-multi");
    const header = document.querySelector("header");
    if (!shelf) return null;
    if (header && header.parentNode) {
      if (shelf.parentNode !== header.parentNode || shelf.previousElementSibling !== header) {
        header.after(shelf);
      }
    } else if (shelf.parentNode !== document.body) {
      document.body.appendChild(shelf);
    }
    return shelf;
  };

  const hideSiblingsAfterShelf = (hide) => {
    const shelf = document.getElementById("shelf-11a6-multi");
    if (!shelf || !shelf.parentNode) return;
    let cur = shelf.nextElementSibling;
    while (cur) {
      if (cur.id !== "shelf-11a6-modal" && !["SCRIPT", "STYLE", "LINK"].includes(cur.tagName)) {
        if (hide) {
          if (!("s11Hidden" in cur.dataset)) {
            cur.dataset.s11Hidden = cur.style.getPropertyValue("display") || "";
          }
          cur.style.setProperty("display", "none", "important");
        } else if ("s11Hidden" in cur.dataset) {
          if (cur.dataset.s11Hidden) cur.style.setProperty("display", cur.dataset.s11Hidden);
          else cur.style.removeProperty("display");
          delete cur.dataset.s11Hidden;
        }
      }
      cur = cur.nextElementSibling;
    }
  };

  const openShelf = (open) => {
    ensureStyle();
    shelfActive = open;
    window.__shelf11a6Active = open;
    document.body.classList.toggle("shelf-11a6-open", open);
    setActiveButton(open);

    if (open) {
      document.querySelectorAll("header a, header button, nav a, nav button").forEach((el) => {
        if (el.id === "nav-shelf-11a6") return;
        const t = (el.textContent || "").trim().toUpperCase();
        if (["VI", "EN", "中文", "한국어"].includes(t)) return;
        el.classList.remove("active", "is-active", "selected");
      });

      const run = (attempt) => {
        if (typeof window.__renderShelf11A6 === "function") window.__renderShelf11A6();
        const shelf = placeShelfRightAfterHeader();
        if (shelf && shelf.children.length > 0) {
          shelf.style.setProperty("display", "block", "important");
          hideSiblingsAfterShelf(true);
          window.scrollTo({ top: 0, behavior: "auto" });
        } else if (attempt > 0) {
          setTimeout(() => run(attempt - 1), 100);
        }
      };
      run(5);
    } else {
      hideSiblingsAfterShelf(false);
      const shelf = document.getElementById("shelf-11a6-multi");
      if (shelf) shelf.style.setProperty("display", "none", "important");
    }
  };

  const inject = () => {
    ensureStyle();
    const label = LABELS[getLang()] || LABELS.vi;
    let btn = document.getElementById("nav-shelf-11a6");
    if (btn) {
      btn.textContent = label;
      setActiveButton(shelfActive);
      return;
    }

    const items = [...document.querySelectorAll("header a, header button, nav a, nav button")];
    const ebookBtn = items.find((el) => /e-book|电子书|전자책/i.test((el.textContent || "").trim()));
    if (!ebookBtn || !ebookBtn.parentElement) return;

    btn = document.createElement("button");
    btn.id = "nav-shelf-11a6";
    btn.type = "button";
    btn.className = ebookBtn.className || "";
    btn.textContent = label;
    btn.style.cssText = "cursor:pointer;margin-right:8px;border:0;border-radius:999px;padding:8px 14px;background:transparent;color:inherit;";
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openShelf(true);
    });

    ebookBtn.parentElement.insertBefore(btn, ebookBtn);
    setActiveButton(shelfActive);
  };

  document.addEventListener("click", (e) => {
    const target = e.target.closest("header a, header button, nav a, nav button");
    if (!target) return;
    if (target.id === "nav-shelf-11a6") return;
    const txt = (target.textContent || "").trim().toUpperCase();
    if (["VI", "EN", "中文", "한국어"].includes(txt)) {
      setTimeout(() => {
        inject();
        if (shelfActive && typeof window.__renderShelf11A6 === "function") window.__renderShelf11A6();
      }, 100);
      return;
    }
    if (shelfActive) openShelf(false);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(inject, 120));
  } else {
    setTimeout(inject, 120);
  }
})();
