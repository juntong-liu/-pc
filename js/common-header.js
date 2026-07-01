(function () {
  var styleId = "site-header-shared-style";
  if (!document.getElementById(styleId)) {
    var styleEl = document.createElement("style");
    styleEl.id = styleId;
    styleEl.textContent =
      ".site-header{position:sticky;top:0;z-index:999;background:rgba(13,27,63,.96);border-bottom:1px solid rgba(255,255,255,.12);backdrop-filter:blur(6px)}" +
      ".site-header__inner{max-width:1200px;margin:0 auto;padding:0 16px;min-height:60px;display:flex;align-items:center;justify-content:space-between;gap:16px}" +
      ".site-header__logo{color:#fff;text-decoration:none;font-weight:700;letter-spacing:1px;white-space:nowrap}" +
      ".site-header__nav{display:flex;flex-wrap:wrap;gap:8px}" +
      ".site-header__link{color:#dce6ff;text-decoration:none;padding:7px 10px;border-radius:8px;font-size:14px;line-height:1}" +
      ".site-header__link:hover{background:rgba(255,255,255,.14);color:#fff}" +
      ".site-header__link.is-active{color:#fff;background:#2d8cf0}" +
      "@media (max-width:860px){.site-header__inner{align-items:flex-start;flex-direction:column;padding-top:10px;padding-bottom:10px}}";
    document.head.appendChild(styleEl);
  }

  function normalizePage(file) {
    if (file === "case.html") return "news.html";
    if (file === "case-detail.html") return "cases.html";
    return file;
  }

  var currentPage = window.location.pathname.split("/").pop() || "home.html";
  currentPage = normalizePage(currentPage);

  var navHtml =
    '<header class="site-header">' +
    '<div class="site-header__inner">' +
    '<a class="site-header__logo" href="./home.html">锐诚数智</a>' +
    '<nav class="site-header__nav" aria-label="公共导航">' +
    '<a class="site-header__link" href="./home.html" data-page="home.html">首页</a>' +
    '<a class="site-header__link" href="./custom-dev.html" data-page="custom-dev.html">定制开发</a>' +
    '<a class="site-header__link" href="./index.html" data-page="index.html">AI客服</a>' +
    '<a class="site-header__link" href="./gov.html" data-page="gov.html">AI政务</a>' +
    '<a class="site-header__link" href="./ai-elderly.html" data-page="ai-elderly.html">AI养老</a>' +
    '<a class="site-header__link" href="./medical.html" data-page="medical.html">医疗叫号</a>' +
    '<a class="site-header__link" href="./equipment.html" data-page="equipment.html">设备租赁</a>' +
    '<a class="site-header__link" href="./pet-service.html" data-page="pet-service.html">宠物服务</a>' +
    '<a class="site-header__link" href="./engineering.html" data-page="engineering.html">工程项目</a>' +
    '<a class="site-header__link" href="./cases.html" data-page="cases.html">案例库</a>' +
    '<a class="site-header__link" href="./news.html" data-page="news.html">资讯动态</a>' +
    '<a class="site-header__link" href="./about.html" data-page="about.html">关于我们</a>' +
    "</nav>" +
    "</div>" +
    "</header>";

  document.body.insertAdjacentHTML("afterbegin", navHtml);

  var navLinks = document.querySelectorAll(".site-header__link[data-page]");
  navLinks.forEach(function (link) {
    var page = link.getAttribute("data-page");
    link.classList.toggle("is-active", page === currentPage);
  });
})();
