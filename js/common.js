/* 共用小工具：不收集任何個人資料 */
(function () {
  window.$ = function (id) { return document.getElementById(id); };
  window.isTeacherMode = function () { return /(?:^|[?&])teacher=1(?:&|$)/.test(location.search || ""); };
  window.openCard = function (html) {
    var ov = document.getElementById("ov");
    var card = document.getElementById("ovCard");
    if (!ov || !card) return;
    card.innerHTML = html;
    ov.classList.remove("hidden");
    card.scrollTop = 0;
  };
  window.closeCard = function () {
    var ov = document.getElementById("ov");
    if (ov) ov.classList.add("hidden");
  };
  window.revealMathWhere = function () {
    var el = document.getElementById("mathWhere");
    if (!el) return;
    el.classList.remove("hidden");
    el.setAttribute("aria-hidden", "false");
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
    try { el.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) {}
  };
  window.showTeacherBack = function () {
    var el = document.getElementById("backHub");
    if (!el) return;
    if (isTeacherMode()) {
      el.classList.remove("hidden");
      el.setAttribute("aria-hidden", "false");
    } else {
      el.classList.add("hidden");
      el.setAttribute("aria-hidden", "true");
    }
  };
  document.addEventListener("click", function (e) {
    if (e.target && e.target.id === "ov") closeCard();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeCard();
  });
  showTeacherBack();
})();
