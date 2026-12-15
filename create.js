(function () {
  const STORAGE_KEY = "bio_builder_v2";
  const GH_TOKEN_KEY = "bio_gh_token";
  const GH_REPO_KEY = "bio_gh_repo";

  const ICON_OPTIONS = [
    ["website", "Website / Chung"],
    ["download", "Tải xuống"],
    ["file", "Tài liệu / File"],
    ["star", "Nổi bật / VIP"],
    ["game", "Game / App"],
    ["facebook", "Facebook"],
    ["tiktok", "TikTok"],
    ["instagram", "Instagram"],
    ["youtube", "YouTube"],
    ["telegram", "Telegram"],
    ["zalo", "Zalo"],
    ["discord", "Discord"],
    ["shop", "Shop / Cửa hàng"],
    ["mail", "Email"],
  ];

  function cloneDefault() {
    const raw = JSON.parse(JSON.stringify(window.BIO_CONFIG || {}));
    if (!Array.isArray(raw.categories)) {
      raw.categories = [];
    }
    return {
      site: raw.site || { brand: "MYBIO.STORE", status: "Online", bgImage: "", particles: true },
      profile: raw.profile || {},
      socials: raw.socials || [],
      categories: raw.categories,
    };
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return cloneDefault();
  }

  let state = loadState();
  let currentFocusId = "profileCard";
  let currentFocusLabel = "Thông tin cá nhân";
  const previewFrame = document.getElementById("previewFrame");
  const saveStatusEl = document.getElementById("saveStatus");
  const editingBadgeEl = document.getElementById("editingBadge");

  function toBase64Utf8(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin);
  }

  function encodeDataParam(obj) {
    return toBase64Utf8(JSON.stringify(obj))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  }

  function buildShareUrl() {
    const base = new URL("./index.html", window.location.href).href;
    return `${base}?data=${encodeDataParam(state)}`;
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function readAndResizeImage(file, maxSize, callback) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        callback(canvas.toDataURL("image/webp", 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function setActiveSection(focusId, label) {
    currentFocusId = focusId;
    currentFocusLabel = label;
    editingBadgeEl.textContent = `Đang chỉnh: ${label}`;
    pushPreview();
  }

  function pushPreview() {
    if (previewFrame.contentWindow) {
      previewFrame.contentWindow.postMessage(
        { type: "BIO_PREVIEW_UPDATE", config: state, focusId: currentFocusId },
        "*"
      );
    }
  }

  function markSaved(showMsg) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const url = buildShareUrl();
    const isTooLong = url.length > 4000;
    document.getElementById("shareUrlInput").value = isTooLong
      ? "Ảnh tải từ máy quá nặng cho link ?data — hãy bấm 'Tải file cấu hình' hoặc 'Đồng bộ trang chủ'!"
      : url;
    document.getElementById("openPublicBtn").href = isTooLong
      ? "./index.html?preview=local"
      : url;

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    saveStatusEl.textContent = `Đã lưu lúc ${hh}:${mm}`;
    saveStatusEl.classList.remove("is-dirty");
    if (showMsg) showToast("Đã lưu thay đổi!");
  }

  function syncOutputs() {
    saveStatusEl.textContent = "Đang chỉnh...";
    saveStatusEl.classList.add("is-dirty");
    pushPreview();

    clearTimeout(syncOutputs._t);
    syncOutputs._t = setTimeout(() => markSaved(false), 500);
  }

  previewFrame.addEventListener("load", pushPreview);

  document.getElementById("saveNowBtn").addEventListener("click", () => {
    markSaved(true);
    pushPreview();
    collapseAll();
  });

  function setPanelCollapsed(panel, collapsed) {
    if (!panel) return;
    panel.classList.toggle("is-collapsed", collapsed);
    const btn = panel.querySelector(".panel-toggle-btn");
    if (btn) btn.textContent = collapsed ? "Mở" : "Thu gọn";
  }

  document.querySelectorAll(".panel-toggle-btn").forEach((btn) => {
    const panel = btn.closest(".panel");
    btn.addEventListener("click", () => {
      setPanelCollapsed(panel, !panel.classList.contains("is-collapsed"));
    });
  });

  function collapseAll() {
    ["panelSite", "panelProfile", "panelSocials"].forEach((id) => {
      setPanelCollapsed(document.getElementById(id), true);
    });
    document.querySelectorAll("#categoriesEditor .item-card").forEach((c) => {
      c.classList.add("is-collapsed");
      const b = c.querySelector(".item-toggle-btn");
      if (b) b.textContent = "Sửa";
    });
    document.querySelectorAll("#categoriesEditor .cat-box").forEach((c) => {
      c.classList.add("is-collapsed");
      const b = c.querySelector(".cat-toggle-btn");
      if (b) b.textContent = "Mở";
    });
  }

  function expandAll() {
    ["panelSite", "panelProfile", "panelSocials"].forEach((id) => {
      setPanelCollapsed(document.getElementById(id), false);
    });
    document.querySelectorAll("#categoriesEditor .cat-box").forEach((c) => {
      c.classList.remove("is-collapsed");
      const b = c.querySelector(".cat-toggle-btn");
      if (b) b.textContent = "Thu gọn";
    });
    document.querySelectorAll("#categoriesEditor .item-card").forEach((c) => {
      c.classList.remove("is-collapsed");
      const b = c.querySelector(".item-toggle-btn");
      if (b) b.textContent = "Thu gọn";
    });
  }

  document.getElementById("collapseAllBtn").addEventListener("click", collapseAll);
  document.getElementById("expandAllBtn").addEventListener("click", expandAll);

  // Site & Profile inputs
  const sBrand = document.getElementById("sBrand");
  const sStatus = document.getElementById("sStatus");
  const sBgImage = document.getElementById("sBgImage");
  const sParticles = document.getElementById("sParticles");

  const pName = document.getElementById("pName");
  const pHandle = document.getElementById("pHandle");
  const pLocation = document.getElementById("pLocation");
  const pAvatar = document.getElementById("pAvatar");
  const pBio = document.getElementById("pBio");
  const pVerified = document.getElementById("pVerified");

  function updateThumb(imgEl, src) {
    if (!imgEl) return;
    if (src) {
      imgEl.src = src;
      imgEl.classList.add("has-img");
    } else {
      imgEl.removeAttribute("src");
      imgEl.classList.remove("has-img");
    }
  }

  function fillTopInputs() {
    const s = state.site || {};
    sBrand.value = s.brand || "";
    sStatus.value = s.status || "";
    sBgImage.value = s.bgImage || "";
    updateThumb(document.getElementById("sBgThumb"), s.bgImage);
    sParticles.checked = s.particles !== false;

    const p = state.profile || {};
    pName.value = p.name || "";
    pHandle.value = p.handle || "";
    pLocation.value = p.location || "";
    pAvatar.value = p.avatar || "";
    updateThumb(document.getElementById("pAvatarThumb"), p.avatar);
    pBio.value = p.bio || "";
    pVerified.checked = Boolean(p.verified);
  }

  [
    [sBrand, "site", "brand", "Thương hiệu (Navbar)"],
    [sStatus, "site", "status", "Trạng thái"],
    [sBgImage, "site", "bgImage", "Ảnh nền"],
    [pName, "profile", "name", "Thông tin cá nhân"],
    [pHandle, "profile", "handle", "Thông tin cá nhân"],
    [pLocation, "profile", "location", "Thông tin cá nhân"],
    [pAvatar, "profile", "avatar", "Thông tin cá nhân"],
    [pBio, "profile", "bio", "Thông tin cá nhân"],
  ].forEach(([el, group, key, label]) => {
    el.addEventListener("focus", () => setActiveSection("profileCard", label));
    el.addEventListener("input", () => {
      state[group] = state[group] || {};
      state[group][key] = el.value;
      syncOutputs();
    });
  });

  sParticles.addEventListener("change", () => {
    setActiveSection("profileCard", "Hiệu ứng nền");
    state.site = state.site || {};
    state.site.particles = sParticles.checked;
    syncOutputs();
  });

  pVerified.addEventListener("change", () => {
    setActiveSection("profileCard", "Thông tin cá nhân");
    state.profile = state.profile || {};
    state.profile.verified = pVerified.checked;
    syncOutputs();
  });

  document.getElementById("pAvatarFile").addEventListener("change", (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    readAndResizeImage(file, 240, (dataUrl) => {
      state.profile = state.profile || {};
      state.profile.avatar = dataUrl;
      pAvatar.value = dataUrl;
      updateThumb(document.getElementById("pAvatarThumb"), dataUrl);
      setActiveSection("profileCard", "Ảnh đại diện");
      syncOutputs();
      showToast("Đã đổi ảnh đại diện!");
    });
  });

  document.getElementById("pAvatarClear").addEventListener("click", () => {
    state.profile = state.profile || {};
    state.profile.avatar = "";
    pAvatar.value = "";
    updateThumb(document.getElementById("pAvatarThumb"), "");
    setActiveSection("profileCard", "Ảnh đại diện");
    syncOutputs();
  });

  document.getElementById("sBgFile").addEventListener("change", (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    readAndResizeImage(file, 1280, (dataUrl) => {
      state.site = state.site || {};
      state.site.bgImage = dataUrl;
      sBgImage.value = dataUrl;
      updateThumb(document.getElementById("sBgThumb"), dataUrl);
      setActiveSection("profileCard", "Ảnh nền");
      syncOutputs();
      showToast("Đã đổi ảnh nền!");
    });
  });

  document.getElementById("sBgClear").addEventListener("click", () => {
    state.site = state.site || {};
    state.site.bgImage = "";
    sBgImage.value = "";
    updateThumb(document.getElementById("sBgThumb"), "");
    setActiveSection("profileCard", "Ảnh nền");
    syncOutputs();
  });

  // Socials Editor (hàng icon dưới Bio)
  function renderSocialsEditor() {
    const container = document.getElementById("socialsEditor");
    container.innerHTML = "";
    state.socials = state.socials || [];

    state.socials.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "item-card";
      const opts = ICON_OPTIONS.map(
        ([v, l]) => `<option value="${v}">${l}</option>`
      ).join("");

      row.innerHTML = `
        <div class="item-card-top">
          <span class="item-card-title">Icon #${idx + 1}</span>
          <button type="button" class="btn btn-danger">Xóa</button>
        </div>
        <div class="grid-2">
          <label class="field">
            <span>Nền tảng</span>
            <select data-k="platform">${opts}</select>
          </label>
          <label class="field">
            <span>Đường dẫn (URL)</span>
            <input type="url" data-k="url" placeholder="https://..." />
          </label>
        </div>
      `;

      row.querySelector(".btn-danger").addEventListener("click", () => {
        state.socials.splice(idx, 1);
        renderSocialsEditor();
        setActiveSection("profileCard", "Hàng icon mạng xã hội");
        syncOutputs();
      });

      const platEl = row.querySelector(`[data-k="platform"]`);
      const urlEl = row.querySelector(`[data-k="url"]`);
      platEl.value = item.platform || "facebook";
      urlEl.value = item.url || "";

      platEl.addEventListener("focus", () => setActiveSection("profileCard", "Hàng icon mạng xã hội"));
      urlEl.addEventListener("focus", () => setActiveSection("profileCard", "Hàng icon mạng xã hội"));

      platEl.addEventListener("input", () => {
        state.socials[idx].platform = platEl.value;
        state.socials[idx].label = platEl.options[platEl.selectedIndex]?.text || platEl.value;
        syncOutputs();
      });
      urlEl.addEventListener("input", () => {
        state.socials[idx].url = urlEl.value;
        syncOutputs();
      });

      container.appendChild(row);
    });
  }

  document.getElementById("addSocialBtn").addEventListener("click", () => {
    setPanelCollapsed(document.getElementById("panelSocials"), false);
    state.socials = state.socials || [];
    state.socials.push({ platform: "facebook", label: "Facebook", url: "https://" });
    renderSocialsEditor();
    setActiveSection("profileCard", "Hàng icon mạng xã hội");
    syncOutputs();
  });

  // Categories Editor (hỗ trợ Thu gọn / Mở từng nhóm & từng mục)
  let openCatIdx = 0;
  let openItemKey = null; // vd: "0-2"

  function renderCategoriesEditor() {
    const container = document.getElementById("categoriesEditor");
    container.innerHTML = "";
    state.categories = state.categories || [];

    state.categories.forEach((cat, catIdx) => {
      const focusId = `category-${catIdx + 1}`;
      const getCatLabel = () => `Danh mục #${catIdx + 1}${cat.title ? ` (${cat.title})` : ""}`;
      const isCatOpen = openCatIdx === catIdx;

      const box = document.createElement("div");
      box.className = "cat-box" + (isCatOpen ? "" : " is-collapsed");

      const head = document.createElement("div");
      head.className = "cat-box-head";
      head.innerHTML = `
        <input type="text" placeholder="Tên danh mục (VD: File Tải Về)" />
        <div class="action-group">
          <button type="button" class="btn btn-primary btn-sm cat-add-top">+ Thêm mục</button>
          <button type="button" class="btn btn-ghost btn-sm cat-toggle-btn">${isCatOpen ? "Thu gọn" : "Mở"}</button>
          <button type="button" class="btn btn-move" data-dir="-1" title="Đưa lên trên" ${catIdx === 0 ? "disabled" : ""}>Lên ↑</button>
          <button type="button" class="btn btn-move" data-dir="1" title="Đưa xuống dưới" ${catIdx === state.categories.length - 1 ? "disabled" : ""}>Xuống ↓</button>
          <button type="button" class="btn btn-danger">Xóa nhóm</button>
        </div>
      `;
      const titleInput = head.querySelector("input");
      titleInput.value = cat.title || "";
      titleInput.addEventListener("focus", () => setActiveSection(focusId, getCatLabel()));
      titleInput.addEventListener("input", () => {
        state.categories[catIdx].title = titleInput.value;
        editingBadgeEl.textContent = `Đang chỉnh: ${getCatLabel()}`;
        syncOutputs();
      });

      head.querySelector(".cat-toggle-btn").addEventListener("click", (e) => {
        const collapsed = box.classList.toggle("is-collapsed");
        e.currentTarget.textContent = collapsed ? "Mở" : "Thu gọn";
        openCatIdx = collapsed ? -1 : catIdx;
      });

      head.querySelector(".cat-add-top").addEventListener("click", () => {
        state.categories[catIdx].items = state.categories[catIdx].items || [];
        state.categories[catIdx].items.push({
          type: "link",
          icon: "website",
          title: "Mục mới",
          badge: "",
          subtitle: "Nhấn để mở",
          url: "https://",
        });
        openCatIdx = catIdx;
        openItemKey = `${catIdx}-${state.categories[catIdx].items.length - 1}`;
        openCatIdx = catIdx;
        openItemKey = `${catIdx}-${state.categories[catIdx].items.length - 1}`;
        renderCategoriesEditor();
        setActiveSection(focusId, getCatLabel());
        syncOutputs();
      });

      head.querySelectorAll(".btn-move").forEach((mvBtn) => {
        mvBtn.addEventListener("click", () => {
          const dir = Number(mvBtn.dataset.dir);
          const targetIdx = catIdx + dir;
          if (targetIdx < 0 || targetIdx >= state.categories.length) return;
          const [moved] = state.categories.splice(catIdx, 1);
          state.categories.splice(targetIdx, 0, moved);
          openCatIdx = targetIdx;
          openCatIdx = catIdx;
        openItemKey = `${catIdx}-${state.categories[catIdx].items.length - 1}`;
        renderCategoriesEditor();
          setActiveSection(`category-${targetIdx + 1}`, `Danh mục #${targetIdx + 1}`);
          syncOutputs();
        });
      });
      head.querySelector(".btn-danger").addEventListener("click", () => {
        state.categories.splice(catIdx, 1);
        openCatIdx = Math.max(0, catIdx - 1);
        openCatIdx = catIdx;
        openItemKey = `${catIdx}-${state.categories[catIdx].items.length - 1}`;
        renderCategoriesEditor();
        syncOutputs();
      });
      box.appendChild(head);

      const itemsList = document.createElement("div");
      itemsList.className = "cat-items-list";
      cat.items = cat.items || [];

      cat.items.forEach((item, itemIdx) => {
        const itemKey = `${catIdx}-${itemIdx}`;
        const isItemOpen = openItemKey === itemKey;
        const card = document.createElement("div");
        card.className = "item-card" + (isItemOpen ? "" : " is-collapsed");
        const iconOpts = ICON_OPTIONS.map(
          ([v, l]) => `<option value="${v}">${l}</option>`
        ).join("");

        card.innerHTML = `
          <div class="item-card-top">
            <span class="item-card-title">#${itemIdx + 1} • ${item.title || "Mục mới"}</span>
            <div class="action-group">
              <button type="button" class="btn btn-outline btn-sm item-toggle-btn">${isItemOpen ? "Thu gọn" : "Sửa"}</button>
              <button type="button" class="btn btn-move" data-dir="-1" title="Đưa lên trên" ${itemIdx === 0 ? "disabled" : ""}>Lên ↑</button>
              <button type="button" class="btn btn-move" data-dir="1" title="Đưa xuống dưới" ${itemIdx === cat.items.length - 1 ? "disabled" : ""}>Xuống ↓</button>
              <button type="button" class="btn btn-danger">Xóa</button>
            </div>
          </div>
          <div class="grid-2">
            <label class="field">
              <span>Kiểu hiển thị</span>
              <select data-k="type">
                <option value="file">Nổi bật (Tài nguyên / Tải về)</option>
                <option value="link">Liên kết thường</option>
              </select>
            </label>
            <label class="field">
              <span>Icon mặc định (khi không dùng ảnh)</span>
              <select data-k="icon">${iconOpts}</select>
            </label>
            <label class="field">
              <span>Tiêu đề</span>
              <input type="text" data-k="title" placeholder="VD: Tài nguyên / Kênh liên hệ" />
            </label>
            <label class="field">
              <span>Nhãn phụ (tùy chọn)</span>
              <input type="text" data-k="badge" placeholder="VD: ZIP • 15 MB hoặc MỚI" />
            </label>
          </div>
          <label class="field">
            <span>Logo / Ảnh riêng cho mục này (dán link hoặc chọn ảnh từ máy)</span>
            <div class="copy-row">
              <img class="thumb-preview" data-thumb="image" alt="" />
              <input type="url" data-k="image" placeholder="https://... (để trống sẽ dùng Icon ở trên)" />
              <label class="btn btn-outline btn-sm" style="white-space: nowrap;">
                Chọn ảnh
                <input type="file" data-file="image" accept="image/*" hidden />
              </label>
              <button type="button" class="btn btn-ghost btn-sm" data-clear="image" title="Xóa logo">Xóa</button>
            </div>
          </label>
          <label class="field">
            <span>Mô tả ngắn</span>
            <input type="text" data-k="subtitle" placeholder="VD: Nhấn để mở liên kết" />
          </label>
          <label class="field">
            <span>Đường dẫn (URL)</span>
            <input type="url" data-k="url" placeholder="https://..." />
          </label>
        `;

        card.querySelector(".item-toggle-btn").addEventListener("click", (e) => {
          const collapsed = card.classList.toggle("is-collapsed");
          e.currentTarget.textContent = collapsed ? "Sửa" : "Thu gọn";
          openItemKey = collapsed ? null : itemKey;
          if (!collapsed) setActiveSection(focusId, `${getCatLabel()} • Mục #${itemIdx + 1}`);
        });

        card.querySelectorAll(".btn-move").forEach((mvBtn) => {
          mvBtn.addEventListener("click", () => {
            const dir = Number(mvBtn.dataset.dir);
            const targetIdx = itemIdx + dir;
            if (targetIdx < 0 || targetIdx >= cat.items.length) return;
            const [moved] = state.categories[catIdx].items.splice(itemIdx, 1);
            state.categories[catIdx].items.splice(targetIdx, 0, moved);
            openCatIdx = catIdx;
        openItemKey = `${catIdx}-${state.categories[catIdx].items.length - 1}`;
        renderCategoriesEditor();
            setActiveSection(focusId, getCatLabel());
            syncOutputs();
          });
        });

        card.querySelector(".btn-danger").addEventListener("click", () => {
          state.categories[catIdx].items.splice(itemIdx, 1);
          openCatIdx = catIdx;
        openItemKey = `${catIdx}-${state.categories[catIdx].items.length - 1}`;
        renderCategoriesEditor();
          setActiveSection(focusId, getCatLabel());
          syncOutputs();
        });

        ["type", "icon", "title", "badge", "image", "subtitle", "url"].forEach((k) => {
          const el = card.querySelector(`[data-k="${k}"]`);
          el.value = item[k] || (k === "type" ? "file" : k === "icon" ? "website" : "");
          el.addEventListener("focus", () => setActiveSection(focusId, `${getCatLabel()} • Mục #${itemIdx + 1}`));
          el.addEventListener("input", () => {
            state.categories[catIdx].items[itemIdx][k] = el.value;
            if (k === "title") {
              card.querySelector(".item-card-title").textContent = `#${itemIdx + 1} • ${el.value || "Mục mới"}`;
            }
            syncOutputs();
          });
        });

        const thumbEl = card.querySelector(`[data-thumb="image"]`);
        updateThumb(thumbEl, item.image);

        card.querySelector(`[data-file="image"]`).addEventListener("change", (e) => {
          const file = e.target.files[0];
          e.target.value = "";
          readAndResizeImage(file, 160, (dataUrl) => {
            state.categories[catIdx].items[itemIdx].image = dataUrl;
            card.querySelector(`[data-k="image"]`).value = dataUrl;
            updateThumb(thumbEl, dataUrl);
            setActiveSection(focusId, `${getCatLabel()} • Mục #${itemIdx + 1}`);
            syncOutputs();
            showToast("Đã gắn logo!");
          });
        });

        card.querySelector(`[data-clear="image"]`).addEventListener("click", () => {
          state.categories[catIdx].items[itemIdx].image = "";
          card.querySelector(`[data-k="image"]`).value = "";
          updateThumb(thumbEl, "");
          setActiveSection(focusId, `${getCatLabel()} • Mục #${itemIdx + 1}`);
          syncOutputs();
        });

        itemsList.appendChild(card);
      });

      box.appendChild(itemsList);

      const addItemBtn = document.createElement("button");
      addItemBtn.type = "button";
      addItemBtn.className = "btn btn-outline btn-sm";
      addItemBtn.textContent = "+ Thêm mục vào nhóm này";
      addItemBtn.addEventListener("click", () => {
        state.categories[catIdx].items.push({
          type: "link",
          icon: "website",
          title: "Mục mới",
          badge: "",
          subtitle: "Nhấn để mở",
          url: "https://",
        });
        openCatIdx = catIdx;
        openItemKey = `${catIdx}-${state.categories[catIdx].items.length - 1}`;
        renderCategoriesEditor();
        setActiveSection(focusId, getCatLabel());
        syncOutputs();
      });
      box.appendChild(addItemBtn);

      container.appendChild(box);
    });
  }

  document.getElementById("addCatBtn").addEventListener("click", () => {
    state.categories = state.categories || [];
    state.categories.push({
      title: "Danh mục mới",
      items: [
        {
          type: "file",
          icon: "website",
          title: "Tài liệu mới",
          badge: "ZIP",
          subtitle: "Mô tả ngắn",
          url: "https://",
        },
      ],
    });
    openCatIdx = state.categories.length - 1;
    openItemKey = `${openCatIdx}-0`;
    renderCategoriesEditor();
    setActiveSection(`category-${state.categories.length}`, "Danh mục mới");
    syncOutputs();
    const lastBox = document.querySelector("#categoriesEditor .cat-box:last-child");
    if (lastBox) lastBox.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  function generateConfigJs() {
    return `window.BIO_CONFIG = ${JSON.stringify(state, null, 2)};\n`;
  }

  const ghRepoInput = document.getElementById("ghRepo");
  const ghTokenInput = document.getElementById("ghToken");
  ghRepoInput.value = localStorage.getItem(GH_REPO_KEY) || "";
  ghTokenInput.value = localStorage.getItem(GH_TOKEN_KEY) || "";

  ghRepoInput.addEventListener("input", () => localStorage.setItem(GH_REPO_KEY, ghRepoInput.value.trim()));
  ghTokenInput.addEventListener("input", () => localStorage.setItem(GH_TOKEN_KEY, ghTokenInput.value.trim()));

  document.getElementById("publishGhBtn").addEventListener("click", async () => {
    const repo = ghRepoInput.value.trim();
    const token = ghTokenInput.value.trim();
    if (!repo || !token) {
      showToast("Vui lòng nhập tên kho và mã token!");
      return;
    }

    const btn = document.getElementById("publishGhBtn");
    btn.disabled = true;
    btn.textContent = "Đang cập nhật...";

    try {
      const apiUrl = `https://api.github.com/repos/${repo}/contents/config.js`;
      const headers = {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
      };

      const getRes = await fetch(apiUrl, { headers });
      let sha;
      if (getRes.ok) {
        const meta = await getRes.json();
        sha = meta.sha;
      }

      const body = {
        message: "Update bio config from admin builder",
        content: toBase64Utf8(generateConfigJs()),
      };
      if (sha) body.sha = sha;

      const putRes = await fetch(apiUrl, {
        method: "PUT",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!putRes.ok) {
        const err = await putRes.json().catch(() => ({}));
        throw new Error(err.message || `HTTP ${putRes.status}`);
      }

      markSaved(false);
      showToast("Đã cập nhật trang chủ! Chờ ~30s sẽ hiển thị.");
    } catch (e) {
      showToast(`Lỗi: ${e.message}`);
    } finally {
      btn.disabled = false;
      btn.textContent = "Lưu & Cập nhật trang chủ";
    }
  });

  document.getElementById("copyShareUrlBtn").addEventListener("click", async () => {
    markSaved(false);
    try {
      await navigator.clipboard.writeText(document.getElementById("shareUrlInput").value);
      showToast("Đã sao chép link Bio!");
    } catch (_) {
      showToast("Không thể sao chép tự động.");
    }
  });

  document.getElementById("downloadConfigBtn").addEventListener("click", () => {
    markSaved(false);
    const blob = new Blob([generateConfigJs()], { type: "application/javascript;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "config.js";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("Đã tải file config.js!");
  });

  document.getElementById("copyConfigBtn").addEventListener("click", async () => {
    markSaved(false);
    try {
      await navigator.clipboard.writeText(generateConfigJs());
      showToast("Đã copy mã cấu hình!");
    } catch (_) {
      showToast("Không thể copy tự động.");
    }
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    state = cloneDefault();
    localStorage.removeItem(STORAGE_KEY);
    fillTopInputs();
    renderSocialsEditor();
    renderCategoriesEditor();
    markSaved(false);
    pushPreview();
    showToast("Đã khôi phục về mặc định!");
  });

  fillTopInputs();
  renderSocialsEditor();
  renderCategoriesEditor();
  markSaved(false);
})();
