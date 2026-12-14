/* ============================================================
   IP 信使 帮助文档 引擎
   - 侧边栏树形菜单（分组可折叠）、搜索过滤 + 高亮
   - 语言切换（懒加载 content/<locale>.js，缺失回退 en-US）
   - 深色/浅色主题、hash 路由、上一个/下一个
   数据：window.LOCALES、window.DOC_I18N[locale]
   ============================================================ */
(function () {
  "use strict";

  var LOCALES = window.LOCALES || [];
  var I18N = window.DOC_I18N || {};

  var FALLBACK = "en-US";
  var STORAGE_LANG = "ipposter.help.lang";
  var STORAGE_THEME = "ipposter.help.theme";

  var THEME_ICON = { light: "fa-moon", dark: "fa-sun" };
  var CHEVRON = '<i class="fa-solid fa-chevron-down chev"></i>';

  var doc = null;           // current locale doc
  var docLocale = FALLBACK; // locale actually rendered
  var route = { g: 0, i: 0 };
  var currentLang = FALLBACK;
  var searchTerm = "";

  // ---- DOM ----
  var el = {};
  function $(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function localeInfo(code) {
    for (var i = 0; i < LOCALES.length; i++) if (LOCALES[i].code === code) return LOCALES[i];
    return { code: code, name: code, htmlLang: code };
  }

  function ui(key) {
    var u = (doc && doc.ui) || {};
    if (u[key] != null) return u[key];
    var f = (I18N[FALLBACK] && I18N[FALLBACK].ui) || {};
    return f[key] != null ? f[key] : "";
  }

  // ---------- 语言加载 ----------
  function loadLocaleScript(code) {
    if (I18N[code]) return Promise.resolve(true);
    return new Promise(function (resolve) {
      var s = document.createElement("script");
      s.src = "assets/js/content/" + code + ".js";
      s.onload = function () { resolve(!!I18N[code]); };
      s.onerror = function () { resolve(false); };
      document.head.appendChild(s);
    });
  }

  function resolveDoc(code) {
    if (I18N[code]) return code;
    return I18N[FALLBACK] ? FALLBACK : null;
  }

  // ---------- 路由 ----------
  function parseHash() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    var m = h.match(/^(\d+)(?:\/(\d+))?$/);
    if (m) {
      route.g = parseInt(m[1], 10) || 0;
      route.i = m[2] != null ? parseInt(m[2], 10) || 0 : 0;
    } else {
      route.g = 0; route.i = 0;
    }
    clampRoute();
  }

  function clampRoute() {
    if (!doc) return;
    if (route.g < 0 || route.g >= doc.groups.length) route.g = 0;
    var items = doc.groups[route.g].items;
    if (route.i < 0 || route.i >= items.length) route.i = 0;
  }

  function hashOf(g, i) { return "#/" + g + "/" + i; }

  // ---------- 渲染内容 ----------
  function renderBlock(b) {
    if (b == null) return "";
    if (typeof b === "string") return b;
    if (b.html != null) return b.html;
    if (b.img != null) {
      var cls = b.cls ? " " + b.cls : "";
      return '<figure class="' + (b.cls || "") + '">' +
        '<img src="assets/img/' + esc(b.img) + '" alt="' + esc(b.cap || "") + '" loading="lazy">' +
        (b.cap ? '<figcaption>' + b.cap + '</figcaption>' : '') + '</figure>';
    }
    if (b.note != null) {
      return '<div class="note ' + esc(b.note) + '">' +
        (b.title ? '<span class="note-title">' + b.title + '</span>' : '') +
        (b.body || "") + '</div>';
    }
    if (b.faq) {
      var h = "";
      for (var k = 0; k < b.faq.length; k++) {
        var f = b.faq[k];
        h += '<details class="faq"><summary>' + f.q + '</summary>' +
             '<div class="faq-body">' + f.a + '</div></details>';
      }
      return h;
    }
    return "";
  }

  function plainText(blocks) {
    var t = [];
    (blocks || []).forEach(function (b) {
      if (typeof b === "string") t.push(strip(b));
      else if (b && b.html) t.push(strip(b.html));
      else if (b && b.cap) t.push(strip(b.cap));
      else if (b && b.body) t.push(strip(b.body));
      else if (b && b.faq) b.faq.forEach(function (f) { t.push(strip(f.q)); t.push(strip(f.a)); });
    });
    return t.join(" ");
  }

  function strip(html) {
    var d = document.createElement("div");
    d.innerHTML = html;
    return d.textContent || "";
  }

  function itemById(id) {
    var out = null;
    doc.groups.forEach(function (g, gi) {
      g.items.forEach(function (it, ii) { if (it.id === id) out = { g: gi, i: ii, item: it, group: g }; });
    });
    return out;
  }

  function renderPage() {
    if (!doc) { el.contentInner.innerHTML = "<p>No content.</p>"; return; }
    var group = doc.groups[route.g];
    var item = group.items[route.i];

    var html = "";
    html += '<div class="breadcrumb"><span>' + group.title + '</span>' +
            '<span class="sep">/</span><span>' + item.title + '</span></div>';
    html += '<h1>' + item.title + '</h1>';
    item.blocks.forEach(function (b) { html += renderBlock(b); });

    // prev / next
    var flat = [];
    doc.groups.forEach(function (g, gi) {
      g.items.forEach(function (it, ii) { flat.push({ g: gi, i: ii, item: it }); });
    });
    var idx = -1;
    for (var n = 0; n < flat.length; n++) if (flat[n].g === route.g && flat[n].i === route.i) { idx = n; break; }
    html += '<div class="pager">';
    if (idx > 0) {
      var p = flat[idx - 1];
      html += '<a href="' + hashOf(p.g, p.i) + '" class="prev"><span class="dir">‹ ' + ui("prev") + '</span><span class="ttl">' + p.item.title + '</span></a>';
    }
    if (idx >= 0 && idx < flat.length - 1) {
      var nx = flat[idx + 1];
      html += '<a href="' + hashOf(nx.g, nx.i) + '" class="next"><span class="dir">' + ui("next") + ' ›</span><span class="ttl">' + nx.item.title + '</span></a>';
    }
    html += '</div>';

    el.contentInner.innerHTML = html;
    el.content.scrollTop = 0;
    updateDocumentTitle(item.title);
  }

  function updateDocumentTitle(pageTitle) {
    var brand = ui("brand") || "IP Poster";
    document.title = pageTitle ? (pageTitle + " · " + brand) : brand;
  }

  // ---------- 侧边栏 ----------
  function renderNav() {
    var root = el.navRoot;
    root.innerHTML = "";
    if (!doc) return;

    doc.groups.forEach(function (g, gi) {
      var sec = document.createElement("div");
      sec.className = "nav-section";
      sec.dataset.g = gi;

      var title = document.createElement("div");
      title.className = "nav-section-title";
      title.innerHTML = '<i class="fa-solid ' + (g.icon || "fa-folder") + '"></i>' +
        '<span>' + g.title + '</span>' + CHEVRON;
      title.addEventListener("click", function () { sec.classList.toggle("collapsed"); });
      sec.appendChild(title);

      var list = document.createElement("ul");
      list.className = "nav-list";
      g.items.forEach(function (it, ii) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = hashOf(gi, ii);
        a.dataset.g = gi; a.dataset.i = ii;
        a.dataset.text = plainText(it.blocks).toLowerCase();
        a.textContent = it.title;
        li.appendChild(a);
        list.appendChild(li);
      });
      sec.appendChild(list);
      root.appendChild(sec);
    });

    markActive();
    applySearch();
  }

  function markActive() {
    var links = el.navRoot.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var on = (+a.dataset.g === route.g && +a.dataset.i === route.i);
      a.classList.toggle("active", on);
    }
  }

  // ---------- 搜索 ----------
  function applySearch() {
    var term = searchTerm.trim().toLowerCase();
    var links = el.navRoot.querySelectorAll(".nav-sublist li a, .nav-list li a");
    var anyVisible = false;

    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var title = a.textContent.toLowerCase();
      var body = a.dataset.text || "";
      var visible = !term || title.indexOf(term) !== -1 || body.indexOf(term) !== -1;
      a.parentNode.style.display = visible ? "" : "none";
      if (visible) anyVisible = true;
    }

    // 分组标题：若该组所有项都隐藏则隐藏整组
    var secs = el.navRoot.querySelectorAll(".nav-section");
    for (var s = 0; s < secs.length; s++) {
      var sec = secs[s];
      var visCount = 0;
      var items = sec.querySelectorAll(".nav-list li a");
      for (var j = 0; j < items.length; j++) if (items[j].parentNode.style.display !== "none") visCount++;
      sec.style.display = (term && visCount === 0) ? "none" : "";
      // 搜索时自动展开
      if (term && visCount > 0) sec.classList.remove("collapsed");
    }

    el.navEmpty.style.display = (term && !anyVisible) ? "block" : "none";
  }

  // ---------- 语言下拉 ----------
  function buildLangMenu() {
    var list = el.langList;
    list.className = "lang-list lang-grid";
    list.innerHTML = "";
    LOCALES.forEach(function (loc) {
      var item = document.createElement("div");
      item.className = "lang-item" + (loc.code === currentLang ? " current" : "");
      item.dataset.code = loc.code;
      item.title = loc.name;
      item.innerHTML = '<span class="nm"></span><span class="code">' + esc(loc.code) + '</span>';
      item.querySelector(".nm").textContent = loc.name;
      item.addEventListener("click", function () { switchLanguage(loc.code); });
      list.appendChild(item);
    });
    updateLangButton();
  }

  function updateLangButton() {
    var info = localeInfo(currentLang);
    el.langLabel.textContent = info.name;
    if (el.brandName) el.brandName.textContent = ui("brand") || info.name;
    document.documentElement.lang = info.htmlLang || info.code;
    document.documentElement.dir = info.rtl ? "rtl" : "ltr";
  }

  function filterLangMenu(term) {
    term = term.trim().toLowerCase();
    var items = el.langList.querySelectorAll(".lang-item");
    for (var i = 0; i < items.length; i++) {
      var t = items[i].textContent.toLowerCase();
      items[i].style.display = (!term || t.indexOf(term) !== -1) ? "" : "none";
    }
  }

  // 把语言菜单定位到视口内：菜单宽 460px。用 position:fixed + left 定位，
  // 绕开 RTL（阿拉伯语等）下 right/left 语义反转导致菜单溢出视口被截断的问题。
  // left 取按钮左缘，再 clamp 到视口内。
  function positionLangMenu() {
    var m = el.langMenu;
    var b = el.langButton.getBoundingClientRect();
    var vw = document.documentElement.clientWidth;
    var mw = Math.min(460, vw);
    var left = Math.max(4, Math.min(b.left, vw - mw - 4));
    var top = b.bottom + 6;
    m.style.left = left + "px";
    m.style.right = "auto";
    m.style.top = top + "px";
  }

  function switchLanguage(code) {
    if (!code) return;
    currentLang = code;
    try { localStorage.setItem(STORAGE_LANG, code); } catch (e) {}
    loadLocaleScript(code).then(function () {
      docLocale = resolveDoc(code) || FALLBACK;
      doc = I18N[docLocale];
      clampRoute();
      buildLangMenu();
      renderNav();
      renderPage();
      el.langMenu.classList.remove("open");
    });
  }

  // ---------- 主题 ----------
  function applyTheme(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    var icon = el.themeToggle.querySelector("i");
    if (icon) icon.className = "fa-solid " + (THEME_ICON[mode] || "fa-moon");
    el.themeToggle.title = mode === "dark" ? ui("themeLight") : ui("themeDark");
    try { localStorage.setItem(STORAGE_THEME, mode); } catch (e) {}
  }

  // ---------- 事件 ----------
  function bind() {
    el.searchInput.placeholder = ui("searchPlaceholder");
    el.langSearch.placeholder = ui("langSearchPlaceholder");
    el.navEmpty.textContent = ui("searchEmpty");

    el.searchInput.addEventListener("input", function () {
      searchTerm = el.searchInput.value;
      el.searchBox.classList.toggle("has-value", !!searchTerm);
      applySearch();
    });
    el.searchClear.addEventListener("click", function () {
      el.searchInput.value = ""; searchTerm = "";
      el.searchBox.classList.remove("has-value");
      applySearch();
      el.searchInput.focus();
    });

    el.langButton.addEventListener("click", function (e) {
      e.stopPropagation();
      el.langMenu.classList.toggle("open");
      if (el.langMenu.classList.contains("open")) {
        positionLangMenu();
        el.langSearch.value = ""; filterLangMenu(""); el.langSearch.focus();
      }
    });
    el.langSearch.addEventListener("input", function () { filterLangMenu(el.langSearch.value); });
    document.addEventListener("click", function (e) {
      if (!el.langSelect.contains(e.target)) el.langMenu.classList.remove("open");
    });

    el.themeToggle.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    el.menuToggle.addEventListener("click", function () {
      el.sidebar.classList.toggle("open");
      el.overlay.classList.toggle("show", el.sidebar.classList.contains("open"));
    });
    el.overlay.addEventListener("click", function () {
      el.sidebar.classList.remove("open");
      el.overlay.classList.remove("show");
    });

    window.addEventListener("hashchange", function () {
      parseHash();
      markActive();
      renderPage();
      if (window.innerWidth <= 900) {
        el.sidebar.classList.remove("open");
        el.overlay.classList.remove("show");
      }
    });
  }

  // ---------- 启动 ----------
  function boot() {
    el.searchBox = $("searchBox");
    el.searchInput = $("searchInput");
    el.searchClear = $("searchClear");
    el.langSelect = $("langSelect");
    el.langButton = $("langButton");
    el.langLabel = $("langLabel");
    el.langMenu = $("langMenu");
    el.langSearch = $("langSearch");
    el.langList = $("langList");
    el.themeToggle = $("themeToggle");
    el.sidebar = $("sidebar");
    el.overlay = $("overlay");
    el.navRoot = $("navRoot");
    el.navEmpty = $("navEmpty");
    el.content = $("content");
    el.contentInner = $("contentInner");
    el.menuToggle = $("menuToggle");
    el.brandName = $("brandName");

    var savedLang = null, savedTheme = null;
    try {
      savedLang = localStorage.getItem(STORAGE_LANG);
      savedTheme = localStorage.getItem(STORAGE_THEME);
    } catch (e) {}
    if (!savedLang) {
      var nav = (navigator.language || "en").toLowerCase();
      for (var i = 0; i < LOCALES.length; i++) {
        if (LOCALES[i].code.toLowerCase() === nav) { savedLang = LOCALES[i].code; break; }
      }
      if (!savedLang) savedLang = nav.indexOf("zh") === 0 ? "zh-CN" : FALLBACK;
    }
    currentLang = savedLang;

    applyTheme(savedTheme === "dark" ? "dark" : "light");

    parseHash();
    loadLocaleScript(currentLang).then(function () {
      docLocale = resolveDoc(currentLang) || FALLBACK;
      if (docLocale !== currentLang) currentLang = docLocale;
      doc = I18N[docLocale];
      buildLangMenu();
      renderNav();
      renderPage();
      bind();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
