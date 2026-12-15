(function () {
  const STORAGE_KEY = "bio_builder_draft_v1";
  const ICON_OPTIONS = [
    ["facebook", "Facebook"],
    ["tiktok", "TikTok"],
    ["instagram", "Instagram"],
    ["youtube", "YouTube"],
    ["zalo", "Zalo"],
    ["telegram", "Telegram"],
    ["discord", "Discord"],
    ["github", "GitHub"],
    ["threads", "Threads"],
    ["shop", "Shop / Cửa hàng"],
    ["website", "Website"],
    ["mail", "Email"],
  ];

  function cloneDefault() {
    return JSON.parse(JSON.stringify(window.BIO_CONFIG || {
      profile: {},
      socials: [],
      files: [],
      links: [],
    }));
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return cloneDefault();
  }

  let state = loadState();
  let previewTimer;

  // Encode UTF-8 JSON to URL-safe Base64
  function encodeDataParam(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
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
    showToast._t = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function syncOutputs() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const url = buildShareUrl();
    document.getElementById("shareUrlInput").value = url;
    document.getElementById("openPublicBtn").href = url;

    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => {
      document.getElementById("previewFrame").src = url;
    }, 220);
  }

  // Bind profile inputs
  const pName = document.getElementById("pName");
  const pHandle = document.getElementById("pHandle");
  const pLocation = document.getElementById("pLocation");
  const pStatus = document.getElementById("pStatus");
  const pAvatar = document.getElementById("pAvatar");
  const pBio = document.getElementById("pBio");
  const pVerified = document.getElementById("pVerified");

  function fillProfileInputs() {
    const p = state.profile || {};
    pName.value = p.name || "";
    pHandle.value = p.handle || "";
    pLocation.value = p.location || "";
    pStatus.value = p.status || "";
    pAvatar.value = p.avatar || "";
    pBio.value = p.bio || "";
    pVerified.checked = Boolean(p.verified);
  }

  [
    [pName, "name"],
    [pHandle, "handle"],
    [pLocation, "location"],
    [pStatus, "status"],
    [pAvatar, "avatar"],
    [pBio, "bio"],
  ].forEach(([el, key]) => {
    el.addEventListener("input", () => {
      state.profile = state.profile || {};
      state.profile[key] = el.value;
      syncOutputs();
    });
  });

  pVerified.addEventListener("change", () => {
    state.profile = state.profile || {};
    state.profile.verified = pVerified.checked;
    syncOutputs();
  });

  // Render Files Editor
  function renderFilesEditor() {
    const container = document.getElementById("filesEditor");
    container.innerHTML = "";
    state.files = state.files || [];

    state.files.forEach((file, idx) => {
      const card = document.createElement("div");
      card.className = "item-card";
      card.innerHTML = `
        <div class="item-card-top">
          <span class="item-card-title">File #${idx + 1}</span>
          <button type="button" class="btn btn-danger">Xóa</button>
        </div>
        <div class="grid-2">
          <label class="field">
            <span>Tên file</span>
            <input type="text" data-k="title" placeholder="VD: Bộ preset Lightroom" />
          </label>
          <label class="field">
            <span>Nhãn / Dung lượng</span>
            <input type="text" data-k="badge" placeholder="VD: ZIP • 25 MB" />
          </label>
        </div>
        <label class="field">
          <span>Mô tả ngắn</span>
          <input type="text" data-k="description" placeholder="VD: Phiên bản mới nhất 2026" />
        </label>
        <label class="field">
          <span>Link tải file (Google Drive, MediaFire, GitHub...)</span>
          <input type="url" data-k="url" placeholder="https://drive.google.com/..." />
        </label>
      `;

      card.querySelector(".btn-danger").addEventListener("click", () => {
        state.files.splice(idx, 1);
        renderFilesEditor();
        syncOutputs();
      });

      ["title", "badge", "description", "url"].forEach((k) => {
        const input = card.querySelector(`[data-k="${k}"]`);
        input.value = file[k] || "";
        input.addEventListener("input", () => {
          state.files[idx][k] = input.value;
          syncOutputs();
        });
      });

      container.appendChild(card);
    });
  }

  // Render Links Editor
  function renderLinksEditor() {
    const container = document.getElementById("linksEditor");
    container.innerHTML = "";
    state.links = state.links || [];

    state.links.forEach((link, idx) => {
      const card = document.createElement("div");
      card.className = "item-card";
      const opts = ICON_OPTIONS.map(
        ([val, label]) => `<option value="${val}">${label}</option>`
      ).join("");

      card.innerHTML = `
        <div class="item-card-top">
          <span class="item-card-title">Link #${idx + 1}</span>
          <button type="button" class="btn btn-danger">Xóa</button>
        </div>
        <div class="grid-2">
          <label class="field">
            <span>Tiêu đề nút</span>
            <input type="text" data-k="title" placeholder="VD: Facebook Cá Nhân" />
          </label>
          <label class="field">
            <span>Biểu tượng (Icon)</span>
            <select data-k="icon">${opts}</select>
          </label>
        </div>
        <label class="field">
          <span>Mô tả phụ</span>
          <input type="text" data-k="subtitle" placeholder="VD: Nhắn tin công việc" />
        </label>
        <label class="field">
          <span>Đường dẫn (URL)</span>
          <input type="url" data-k="url" placeholder="https://..." />
        </label>
        <label class="checkbox-field">
          <input type="checkbox" data-k="highlight" />
          <span>Làm nổi bật nút này</span>
        </label>
      `;

      card.querySelector(".btn-danger").addEventListener("click", () => {
        state.links.splice(idx, 1);
        renderLinksEditor();
        syncOutputs();
      });

      ["title", "subtitle", "url", "icon"].forEach((k) => {
        const el = card.querySelector(`[data-k="${k}"]`);
        el.value = link[k] || (k === "icon" ? "website" : "");
        el.addEventListener("input", () => {
          state.links[idx][k] = el.value;
          syncOutputs();
        });
      });

      const hl = card.querySelector(`[data-k="highlight"]`);
      hl.checked = Boolean(link.highlight);
      hl.addEventListener("change", () => {
        state.links[idx].highlight = hl.checked;
        syncOutputs();
      });

      container.appendChild(card);
    });
  }

  document.getElementById("addFileBtn").addEventListener("click", () => {
    state.files = state.files || [];
    state.files.push({
      title: "File mới",
      badge: "ZIP",
      description: "Nhấn Lấy file để tải xuống",
      url: "https://",
    });
    renderFilesEditor();
    syncOutputs();
  });

  document.getElementById("addLinkBtn").addEventListener("click", () => {
    state.links = state.links || [];
    state.links.push({
      title: "Liên kết mới",
      subtitle: "",
      icon: "website",
      url: "https://",
      highlight: false,
    });
    renderLinksEditor();
    syncOutputs();
  });

  document.getElementById("copyShareUrlBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById("shareUrlInput").value);
      showToast("Đã sao chép link Bio!");
    } catch (_) {
      showToast("Không thể sao chép tự động, hãy copy thủ công.");
    }
  });

  function generateConfigJs() {
    return `window.BIO_CONFIG = ${JSON.stringify(state, null, 2)};\n`;
  }

  document.getElementById("downloadConfigBtn").addEventListener("click", () => {
    const blob = new Blob([generateConfigJs()], { type: "application/javascript;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "config.js";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("Đã tải file config.js!");
  });

  document.getElementById("copyConfigBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(generateConfigJs());
      showToast("Đã copy nội dung config.js!");
    } catch (_) {
      showToast("Không thể copy tự động.");
    }
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    state = cloneDefault();
    localStorage.removeItem(STORAGE_KEY);
    fillProfileInputs();
    renderFilesEditor();
    renderLinksEditor();
    syncOutputs();
    showToast("Đã khôi phục về mặc định!");
  });

  // Init
  fillProfileInputs();
  renderFilesEditor();
  renderLinksEditor();
  syncOutputs();
})();
