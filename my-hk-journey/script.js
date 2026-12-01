/* =========================================================
   我的香港旅程 - 全站共用腳本 (script.js)
   規格護欄：純原生 Vanilla JavaScript，零外部依賴
   功能清單：
   1. 手機版漢堡選單開合（同步切換 aria-expanded）
   2. 導覽列自動標示當前頁面（aria-current="page"）
   3. contact.html 行前 FAQ 手風琴（支援複數展開）
   4. services.html 快速錨點平滑捲動與「回到頂部」浮動按鈕
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  highlightCurrentNav();
  initMultiOpenFaq();
  initAnchorScrollAndBackToTop();
});

/**
 * 1. 手機版漢堡選單開合控制
 */
function initMobileNav() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");

  if (!toggleBtn || !nav) return;

  const setExpanded = (isOpen) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    nav.classList.toggle("is-open", isOpen);
  };

  toggleBtn.addEventListener("click", () => {
    const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setExpanded(!currentlyOpen);
  });

  // 點擊選單連結後自動收合
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 640) {
        setExpanded(false);
      }
    });
  });

  // 按 ESC 關閉選單
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
      setExpanded(false);
      toggleBtn.focus();
    }
  });

  // 視窗放大超過 640px 斷點時重置狀態
  window.addEventListener("resize", () => {
    if (window.innerWidth > 640 && toggleBtn.getAttribute("aria-expanded") === "true") {
      setExpanded(false);
    }
  });
}

/**
 * 2. 導覽列自動標示當前頁面狀態 (aria-current="page")
 */
function highlightCurrentNav() {
  const navLinks = document.querySelectorAll("#primary-nav a");
  if (!navLinks.length) return;

  const pathname = window.location.pathname;
  const currentFile = pathname.split("/").pop() || "index.html";

  navLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    const targetFile = href.replace(/^\.\//, "").split("#")[0] || "index.html";

    if (targetFile === currentFile) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

/**
 * 3. contact.html 行前 FAQ 手風琴（PRD 鎖定：複數展開模式）
 * 可同時開啟多個題目方便旅客對照閱讀
 */
function initMultiOpenFaq() {
  const triggers = document.querySelectorAll(".faq-trigger");
  if (!triggers.length) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;

      if (!panel) return;

      // 複數展開：僅切換當前點擊項目，不自動關閉其他已展開項目
      trigger.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });
}

/**
 * 4. services.html 快速錨點平滑捲動與「回到頂部」浮動按鈕
 */
function initAnchorScrollAndBackToTop() {
  const anchorLinks = document.querySelectorAll(".anchor-link[href^='#']");
  const backToTopBtn = document.getElementById("back-to-top");

  if (anchorLinks.length) {
    anchorLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");
        const targetEl = targetId ? document.querySelector(targetId) : null;
        if (!targetEl) return;

        event.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });

        // 更新按鈕選取樣式
        anchorLinks.forEach((item) => item.classList.remove("is-active"));
        link.classList.add("is-active");
      });
    });
  }

  if (backToTopBtn) {
    const toggleVisibility = () => {
      if (window.scrollY > 360) {
        backToTopBtn.classList.add("is-visible");
      } else {
        backToTopBtn.classList.remove("is-visible");
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}
