const TABS = ["home","heritage","media","creative"];
function openTab(id,btn){ document.querySelectorAll(".tab-page").forEach(e=>e.classList.remove("active")); document.querySelectorAll(".nav-btn").forEach(e=>e.classList.remove("active")); document.getElementById(id)?.classList.add("active"); if(btn) btn.classList.add("active"); }
function openTabById(id){ openTab(id,document.querySelectorAll(".nav-btn")[TABS.indexOf(id)]); }

window.dl11a6Switch = function (el, key) { var root = (el && el.closest && el.closest('#digital-learning-11a6')) || document.getElementById('digital-learning-11a6'); if (!root || !key) return; root.querySelectorAll('[data-dl-tab]').forEach(function (btn) { var active = btn.getAttribute('data-dl-tab') === key; btn.setAttribute('aria-selected', active ? 'true' : 'false'); btn.style.setProperty('background', active ? '#16165A' : '#fff', 'important'); btn.style.setProperty('color', active ? '#fff' : '#16165A', 'important'); }); root.querySelectorAll('[data-dl-panel]').forEach(function (panel) { var match = panel.getAttribute('data-dl-panel') === key; if (match) { panel.hidden = false; panel.removeAttribute('hidden'); panel.style.setProperty('display', 'block', 'important'); } else { panel.hidden = true; panel.setAttribute('hidden', ''); panel.style.setProperty('display', 'none', 'important'); var vid = panel.querySelector('video'); if (vid && !vid.paused) vid.pause(); } }); };


(function () {
  if (window.dl11a6QuizBound) return;
  window.dl11a6QuizBound = true;

  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!target || !target.closest) return;

    var opt = target.closest("#digital-learning-11a6 .quiz-opt");
    if (!opt) return;

    var block = opt.closest(".quiz-block");
    if (!block) return;

    var feedback = block.querySelector(".quiz-feedback");
    block.querySelectorAll(".quiz-opt").forEach(function (b) {
      b.style.setProperty("background", "#fcf9f3", "important");
      b.style.setProperty("border-color", "rgba(22,22,90,.2)", "important");
      b.style.setProperty("color", "#16165A", "important");
    });

    if (opt.getAttribute("data-correct") === "1") {
      opt.style.setProperty("background", "#e6f6ec", "important");
      opt.style.setProperty("border-color", "#1f8a4c", "important");
      opt.style.setProperty("color", "#145c32", "important");
      if (feedback) feedback.textContent = "Chính xác! Bạn trả lời rất tốt.";
    } else {
      opt.style.setProperty("background", "#fdeaea", "important");
      opt.style.setProperty("border-color", "#c93b3b", "important");
      opt.style.setProperty("color", "#8c2222", "important");
      if (feedback) feedback.textContent = "Chưa đúng rồi, bạn thử chọn đáp án khác nhé.";
    }
  }, true);
})();
