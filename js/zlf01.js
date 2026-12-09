/* 诗韵华章 · 交互脚本 zlf01.js —— 原生 JavaScript，无任何第三方框架 */

document.addEventListener("DOMContentLoaded", function () {
  /* ---------- 1. 移动端导航展开 ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var navList = document.getElementById("navList");
  if (menuBtn && navList) {
    menuBtn.addEventListener("click", function () {
      navList.classList.toggle("open");
    });
    navList.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { navList.classList.remove("open"); });
    });
  }

  /* ---------- 2. 列表页分类筛选 ---------- */
  var tabs = document.querySelectorAll(".category-tabs button");
  var items = document.querySelectorAll(".poem-item");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); });
      tab.classList.add("active");
      var cat = tab.getAttribute("data-cat");
      items.forEach(function (item) {
        item.style.display = (cat === "all" || item.getAttribute("data-cat") === cat) ? "" : "none";
      });
    });
  });

  /* ---------- 3. 收藏功能（localStorage） ---------- */
  var favBtns = document.querySelectorAll(".fav-btn");
  favBtns.forEach(function (btn) {
    var id = btn.getAttribute("data-id");
    var favs = JSON.parse(localStorage.getItem("zlf-favs") || "[]");
    if (favs.indexOf(id) > -1) btn.textContent = "已收藏";
    btn.addEventListener("click", function () {
      var cur = JSON.parse(localStorage.getItem("zlf-favs") || "[]");
      var idx = cur.indexOf(id);
      if (idx > -1) { cur.splice(idx, 1); btn.textContent = "收藏"; }
      else { cur.push(id); btn.textContent = "已收藏"; }
      localStorage.setItem("zlf-favs", JSON.stringify(cur));
    });
  });

  /* ---------- 4. AI 诗词助手（本地规则应答） ---------- */
  var form = document.getElementById("chatForm");
  var input = document.getElementById("chatInput");
  var log = document.getElementById("chatLog");
  function appendMsg(text, mine) {
    var row = document.createElement("div");
    row.className = "bubble-row" + (mine ? " mine" : "");
    var bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = text;
    row.appendChild(bubble);
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
  }
  function reply(q) {
    if (/你好|您好|hi|hello/i.test(q)) return "您好，欢迎来到诗韵华章。我是您的诗词助手，可为您解析诗词、对句唱和。请问想了解哪一首？";
    if (/静夜思|李白/.test(q)) return "《静夜思》为唐代李白所作，二十字写尽游子思乡之情。『举头望明月，低头思故乡』以浅白口语传千古深情，正是唐诗『清水出芙蓉』的典范。";
    if (/春晓|孟浩然/.test(q)) return "《春晓》作者孟浩然。『春眠不觉晓，处处闻啼鸟』从听觉写春晨，惜花之情含蓄婉转，是盛唐山水田园诗的代表。";
    if (/对诗|上联|出题/.test(q)) return "既言对诗，我先出一句：『清风明月本无价』。请您对下联，我静候佳句。";
    if (/苏轼|水调歌头|明月几时有/.test(q)) return "《水调歌头·明月几时有》作于中秋，苏轼望月怀弟，由『人有悲欢离合』转至『千里共婵娟』，旷达温情并存，堪称宋词巅峰。";
    if (/元曲|天净沙|马致远/.test(q)) return "《天净沙·秋思》马致远作，『枯藤老树昏鸦』以名词并置成画，被誉为『秋思之祖』，是元曲小令的绝唱。";
    if (/赏析|主旨|意思/.test(q)) return "赏析诗词可从三处入手：一察意象，二品语言，三体情志。您可指定篇目，我为您逐句拆解。";
    return "这是一首好诗。您不妨告诉我作者或朝代，我为您细说它的意象与情志。也可试试问我『李白』『苏轼』或『对诗』。";
  }
  function send() {
    var q = input.value.trim();
    if (!q) return;
    appendMsg(q, true);
    input.value = "";
    setTimeout(function () { appendMsg(reply(q), false); }, 500);
  }
  if (form) {
    form.addEventListener("submit", function (e) { e.preventDefault(); send(); });
    document.querySelectorAll(".quick-ask button").forEach(function (b) {
      b.addEventListener("click", function () { input.value = b.getAttribute("data-q") || b.textContent; send(); });
    });
    appendMsg("您好，我是诗韵华章 AI 助手。可与我谈诗论词、对句解析，请问想从何说起？", false);
  }

  /* ---------- 5. 回到顶部 ---------- */
  var back = document.getElementById("backTop");
  if (back) {
    window.addEventListener("scroll", function () {
      back.style.display = window.scrollY > 400 ? "block" : "none";
    });
    back.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------- 6. 入场动画（IntersectionObserver） ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("animate-up"); io.unobserve(en.target); }
      });
    }, { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  }
});
