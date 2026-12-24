(() => {
  const cfg = window.OYUN_AYARLARI || {};

  const slides = [
    {
      src: "assets/menu.jpg",
      alt: "Marmaray Tren Simülatörü ana menü ekranı: E32000 5 vagon tren ve Halkalı - Gebze sefer seçimi",
      captionTitle: "Yeni Sefer Ekranı:",
      captionText: "B1 Marmaray hattında Serbest, Tarifeli ve Eğitim modları, kalkış/varış istasyon seçimi, saat ve hava ayarları."
    },
    {
      src: "assets/kabin.jpg",
      alt: "Marmaray Tren Simülatörü kabin içi görünüm: Mustafa Kemal istasyonuna yaklaşırken 60 km/sa hız ve ATP açık",
      captionTitle: "Kabin İçi Sürüş:",
      captionText: "Mustafa Kemal yaklaşmasında 60 km/sa hız, ATP açık, elektrik/hava göstergeleri ve 5 vagonluk tren durum paneli."
    },
    {
      src: "assets/istasyon.jpg",
      alt: "Marmaray Tren Simülatörü dış kamera: Maltepe istasyonunda kapılar açık, 320 yolcu ve 100 puan",
      captionTitle: "İstasyon ve Dış Kamera:",
      captionText: "Maltepe peronunda sol kapılar açık, 320 yolcu ve 100 puan takibi ile Peronu izle kamera seçeneği."
    }
  ];

  // ===== GÜVENLİ İNDİRME BAĞLANTISI KONTROLÜ =====
  function getValidDownloadUrl(raw) {
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value) return "";
    try {
      const parsed = new URL(value, window.location.href);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
      return "";
    } catch {
      return "";
    }
  }

  const downloadUrl = getValidDownloadUrl(cfg.indirLinki);
  const fullLabel = (cfg.indirButonYazisi || "Oyunu İndir").trim();
  const shortLabel = (cfg.ustIndirButonYazisi || "İndir").trim();
  const versionText = (cfg.surum || "v1.3.4").trim();
  const openInNewTab = cfg.yeniSekmedeAc !== false;

  // Sürüm etiketlerini güncelle
  document.querySelectorAll("[data-version-label]").forEach((el) => {
    el.textContent = versionText;
  });

  // İndirme açıklama metnini güncelle
  const noteEl = document.getElementById("download-note");
  if (noteEl && typeof cfg.platformNotu === "string" && cfg.platformNotu.trim()) {
    noteEl.textContent = cfg.platformNotu.trim();
  }

  // Bilgi penceresi (bağlantı boşsa açılır)
  const linkModal = document.getElementById("link-modal");
  const linkModalClose = document.getElementById("link-modal-close");
  const linkModalOk = document.getElementById("link-modal-ok");

  function openLinkModal() {
    linkModal.hidden = false;
    linkModalOk.focus();
  }

  function closeLinkModal() {
    linkModal.hidden = true;
  }

  if (linkModal) {
    linkModalClose.addEventListener("click", closeLinkModal);
    linkModalOk.addEventListener("click", closeLinkModal);
    linkModal.addEventListener("click", (e) => {
      if (e.target === linkModal) closeLinkModal();
    });
  }

  // Tüm İndir butonlarını ayarlar.js'ye bağla
  document.querySelectorAll("[data-download-link]").forEach((anchor) => {
    const labelSpan = anchor.querySelector("span");
    if (labelSpan) {
      labelSpan.textContent = anchor.dataset.downloadLabel === "short" ? shortLabel : fullLabel;
    }

    if (downloadUrl) {
      anchor.href = downloadUrl;
      if (openInNewTab) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      } else {
        anchor.removeAttribute("target");
      }
    } else {
      anchor.href = "#indir";
      anchor.addEventListener("click", (e) => {
        e.preventDefault();
        openLinkModal();
      });
    }
  });

  // ===== MOBİL MENÜ =====
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("ana-menu");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ===== GALERİ SEKMELERİ =====
  let activeSlide = 0;
  const mainImg = document.getElementById("gallery-main-img");
  const captionEl = document.getElementById("gallery-caption");
  const stageBtn = document.getElementById("stage-zoom-btn");
  const tabBtns = document.querySelectorAll(".gallery-tab");
  const thumbBtns = document.querySelectorAll(".thumb-btn");

  function setSlide(index) {
    activeSlide = (index + slides.length) % slides.length;
    const item = slides[activeSlide];
    if (mainImg) {
      mainImg.src = item.src;
      mainImg.alt = item.alt;
    }
    if (stageBtn) {
      stageBtn.dataset.lightboxIndex = String(activeSlide);
    }
    if (captionEl) {
      captionEl.textContent = "";
      const strong = document.createElement("strong");
      strong.textContent = item.captionTitle;
      captionEl.append(strong, " ", item.captionText);
    }
    tabBtns.forEach((btn) => {
      const isActive = Number(btn.dataset.slide) === activeSlide;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    thumbBtns.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.slide) === activeSlide);
    });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => setSlide(Number(btn.dataset.slide)));
  });

  thumbBtns.forEach((btn) => {
    btn.addEventListener("click", () => setSlide(Number(btn.dataset.slide)));
  });

  // ===== TAM EKRAN LIGHTBOX =====
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let lightboxIndex = 0;

  function renderLightbox() {
    const item = slides[lightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = `${item.captionTitle} ${item.captionText}`;
  }

  function openLightbox(index) {
    lightboxIndex = (index + slides.length) % slides.length;
    renderLightbox();
    lightbox.hidden = false;
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
  }

  document.querySelectorAll("[data-lightbox-index]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openLightbox(Number(trigger.dataset.lightboxIndex || 0));
    });
  });

  if (lightbox) {
    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", () => {
      lightboxIndex = (lightboxIndex - 1 + slides.length) % slides.length;
      renderLightbox();
    });
    lightboxNext.addEventListener("click", () => {
      lightboxIndex = (lightboxIndex + 1) % slides.length;
      renderLightbox();
    });
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (lightbox && !lightbox.hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") {
        lightboxIndex = (lightboxIndex - 1 + slides.length) % slides.length;
        renderLightbox();
      }
      if (e.key === "ArrowRight") {
        lightboxIndex = (lightboxIndex + 1) % slides.length;
        renderLightbox();
      }
    } else if (linkModal && !linkModal.hidden && e.key === "Escape") {
      closeLinkModal();
    }
  });
})();
