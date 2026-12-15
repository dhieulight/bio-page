(function () {
  function decodeDataParam() {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = params.get("data");
      if (!raw) return null;
      const base64 = raw.replace(/-/g, "+").replace(/_/g, "/");
      const bin = atob(base64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (_) {
      return null;
    }
  }

  const ICONS = {
    facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.22.66-.48v-1.7c-2.73.6-3.3-1.32-3.3-1.32-.44-1.13-1.1-1.43-1.1-1.43-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.1.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.84c.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.16.57.67.48A10 10 0 0 0 12 2z"/></svg>`,
    zalo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    telegram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
    discord: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.01.06.02.09.01 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12z"/></svg>`,
    shop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    website: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
    file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    game: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="2"/></svg>`,
  };

  const DOWNLOAD_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`;
  const ARROW_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
  const FOLDER_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg>`;

  function getIcon(name) {
    return ICONS[(name || "").toLowerCase()] || ICONS.website;
  }

  function getInitials(name) {
    if (!name) return "B";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  const drawer = document.getElementById("sidebarDrawer");
  const backdrop = document.getElementById("sidebarBackdrop");
  function openSidebar() {
    drawer.classList.add("active");
    backdrop.classList.add("active");
  }
  function closeSidebar() {
    drawer.classList.remove("active");
    backdrop.classList.remove("active");
  }
  document.getElementById("menuBtn").addEventListener("click", openSidebar);
  document.getElementById("closeSidebarBtn").addEventListener("click", closeSidebar);
  backdrop.addEventListener("click", closeSidebar);

  let currentPageName = "Trang Bio";

  function renderPage(config, focusId) {
    const site = config.site || {};
    const profile = config.profile || {};

    const brand = site.brand || profile.name || "MYBIO.STORE";
    document.getElementById("brandTitle").textContent = brand;
    const statusPill = document.getElementById("statusPill");
    if (site.status) {
      statusPill.style.display = "inline-flex";
      document.getElementById("statusText").textContent = site.status;
    } else {
      statusPill.style.display = "none";
    }

    const bgLayer = document.getElementById("bgImageLayer");
    if (site.bgImage) {
      bgLayer.style.backgroundImage = `url("${site.bgImage}")`;
      bgLayer.classList.add("has-bg");
    } else {
      bgLayer.style.backgroundImage = "";
      bgLayer.classList.remove("has-bg");
    }

    const layer = document.getElementById("particlesLayer");
    if (site.particles !== false) {
      if (layer.childElementCount === 0) {
        for (let i = 0; i < 18; i++) {
          const p = document.createElement("span");
          p.className = "particle";
          p.style.left = `${Math.random() * 100}%`;
          p.style.animationDuration = `${6 + Math.random() * 8}s`;
          p.style.animationDelay = `${Math.random() * 6}s`;
          p.style.opacity = `${0.2 + Math.random() * 0.45}`;
          layer.appendChild(p);
        }
      }
      layer.style.display = "block";
    } else {
      layer.style.display = "none";
    }

    const name = profile.name || "Trang Bio";
    currentPageName = name;
    document.title = `${name} • ${brand}`;
    document.getElementById("profileName").textContent = name;
    document.getElementById("profileHandle").textContent = profile.handle || "";
    document.getElementById("profileLocation").textContent = profile.location || "";
    document.getElementById("profileBio").textContent = profile.bio || "";
    document.getElementById("footerText").textContent = `© ${new Date().getFullYear()} ${brand}`;

    document.getElementById("metaSep").style.display =
      profile.handle && profile.location ? "inline" : "none";
    document.getElementById("verifiedBadge").style.display =
      profile.verified ? "inline-flex" : "none";

    const avatarBox = document.getElementById("avatarBox");
    avatarBox.innerHTML = "";
    if (profile.avatar) {
      const img = document.createElement("img");
      img.src = profile.avatar;
      img.alt = name;
      img.onerror = () => { avatarBox.textContent = getInitials(name); };
      avatarBox.appendChild(img);
    } else {
      avatarBox.textContent = getInitials(name);
    }

    const socialsRow = document.getElementById("socialsRow");
    socialsRow.innerHTML = "";
    (config.socials || []).forEach((item) => {
      if (!item.url) return;
      const a = document.createElement("a");
      a.className = "social-pill";
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.title = item.label || item.platform;
      a.innerHTML = getIcon(item.platform);
      socialsRow.appendChild(a);
    });

    let categories = Array.isArray(config.categories) ? config.categories : [];
    if (categories.length === 0) {
      if ((config.files || []).length > 0) {
        categories.push({
          title: "Tài Nguyên & File Tải Về",
          items: config.files.map((f) => ({
            type: "file",
            title: f.title,
            subtitle: f.description,
            badge: f.badge,
            url: f.url,
          })),
        });
      }
      if ((config.links || []).length > 0) {
        categories.push({
          title: "Liên Kết",
          items: config.links.map((l) => ({
            type: "link",
            icon: l.icon,
            title: l.title,
            subtitle: l.subtitle,
            url: l.url,
          })),
        });
      }
    }

    const categoriesStack = document.getElementById("categoriesStack");
    const sidebarTree = document.getElementById("sidebarTree");
    categoriesStack.innerHTML = "";
    sidebarTree.innerHTML = "";

    categories.forEach((cat, catIdx) => {
      const catId = `category-${catIdx + 1}`;

      const sideLink = document.createElement("a");
      sideLink.className = "sidebar-cat-link";
      sideLink.href = `#${catId}`;
      sideLink.innerHTML = `${FOLDER_ICON}<span></span>`;
      sideLink.querySelector("span").textContent = cat.title || "Danh mục";
      sideLink.addEventListener("click", closeSidebar);
      sidebarTree.appendChild(sideLink);

      const section = document.createElement("section");
      section.className = "glass-card category-card";
      section.id = catId;

      const head = document.createElement("div");
      head.className = "category-header";
      head.innerHTML = `<span class="category-dot"></span><h2 class="category-title"></h2>`;
      head.querySelector(".category-title").textContent = cat.title || "Danh mục";
      section.appendChild(head);

      const itemsWrap = document.createElement("div");
      itemsWrap.className = "category-items";

      (cat.items || []).forEach((item) => {
        if (!item.url) return;
        const isFile = item.type === "file";
        const a = document.createElement("a");
        a.className = "row-item" + (isFile ? " is-file" : "");
        a.href = item.url;
        if (!item.url.startsWith("mailto:") && !item.url.startsWith("tel:")) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }

        const iconWrap = document.createElement("div");
        iconWrap.className = "row-icon";
        const fallbackSvg = getIcon(item.icon || (isFile ? "file" : "website"));
        if (item.image) {
          const img = document.createElement("img");
          img.src = item.image;
          img.alt = item.title || "";
          img.onerror = () => { iconWrap.innerHTML = fallbackSvg; };
          iconWrap.appendChild(img);
        } else {
          iconWrap.innerHTML = fallbackSvg;
        }

        const content = document.createElement("div");
        content.className = "row-content";

        const titleEl = document.createElement("div");
        titleEl.className = "row-title";
        titleEl.textContent = item.title || "Mục mới";
        content.appendChild(titleEl);

        if (item.badge || item.subtitle) {
          const meta = document.createElement("div");
          meta.className = "row-meta";
          if (item.badge) {
            const badge = document.createElement("span");
            badge.className = "file-badge";
            badge.textContent = item.badge;
            meta.appendChild(badge);
          }
          if (item.subtitle) {
            const sub = document.createElement("span");
            sub.className = "row-subtitle";
            sub.textContent = item.subtitle;
            meta.appendChild(sub);
          }
          content.appendChild(meta);
        }

        const btn = document.createElement("div");
        btn.className = "row-action-btn";
        btn.innerHTML = `<span>Mở</span>${ARROW_ICON}`;

        a.appendChild(iconWrap);
        a.appendChild(content);
        a.appendChild(btn);
        itemsWrap.appendChild(a);
      });

      section.appendChild(itemsWrap);
      categoriesStack.appendChild(section);
    });

    // Highlight & scroll to section currently being edited in builder
    document.querySelectorAll(".editing-highlight").forEach((el) => {
      el.classList.remove("editing-highlight");
    });
    if (focusId) {
      const target = document.getElementById(focusId);
      if (target) {
        target.classList.add("editing-highlight");
        target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  function getInitialConfig() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview") === "local") {
      try {
        const draft = localStorage.getItem("bio_builder_v2");
        if (draft) return JSON.parse(draft);
      } catch (_) {}
    }
    return decodeDataParam() || window.BIO_CONFIG || {};
  }

  // Initial render
  const initialConfig = getInitialConfig();
  renderPage(initialConfig);

  // Instant live preview updates from create.html
  window.addEventListener("message", (event) => {
    if (event.data && event.data.type === "BIO_PREVIEW_UPDATE") {
      renderPage(event.data.config || {}, event.data.focusId || null);
    }
  });

  // Theme Toggle
  const html = document.documentElement;
  const savedTheme = localStorage.getItem("bio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    html.setAttribute("data-theme", savedTheme);
  }
  document.getElementById("themeBtn").addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("bio-theme", next);
  });

  // Share
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  document.getElementById("shareBtn").addEventListener("click", async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: currentPageName, url });
        return;
      } catch (_) {}
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast("Đã sao chép liên kết!");
    } catch (_) {
      showToast("Không thể sao chép liên kết");
    }
  });
})();
