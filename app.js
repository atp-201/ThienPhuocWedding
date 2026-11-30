(() => {
  "use strict";

  const CONFIG = window.WEDDING_CONFIG;
  if (!CONFIG) return;

  const $ = (id) => document.getElementById(id);

  const toastEl = $("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2800);
  }

  function formatNow() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  }

  function setText(id, value) {
    const el = $(id);
    if (el && value !== undefined && value !== null) {
      el.textContent = typeof value === "string" ? value.normalize("NFC") : String(value);
    }
  }

  function hydrateContent() {
    document.title = CONFIG.pageTitle || "Thiệp Cưới Long Phụng";

    setText("coverGroomName", CONFIG.couple.groomShortName);
    setText("coverBrideName", CONFIG.couple.brideShortName);
    setText("coverDate", CONFIG.couple.coverDateText);
    setText("coverInviteLabel", CONFIG.couple.coverInviteLabel);
    setText("openInviteBtn", CONFIG.couple.coverButtonText);

    setText("heroGroomShort", CONFIG.couple.groomShortName);
    setText("heroBrideShort", CONFIG.couple.brideShortName);
    const heroPhotoImg = $("heroPhotoImg");
    if (heroPhotoImg && CONFIG.heroPhoto) {
      heroPhotoImg.setAttribute("href", CONFIG.heroPhoto);
    }

    setText("groomFamilyTitle", CONFIG.families.groom.title);
    setText("groomFather", CONFIG.families.groom.father);
    setText("groomMother", CONFIG.families.groom.mother);
    setText("groomAddress", CONFIG.families.groom.address);

    setText("brideFamilyTitle", CONFIG.families.bride.title);
    setText("brideFather", CONFIG.families.bride.father);
    setText("brideMother", CONFIG.families.bride.mother);
    setText("brideAddress", CONFIG.families.bride.address);

    setText("groomFullName", CONFIG.couple.groomFullName);
    setText("groomOrder", CONFIG.couple.groomOrder);
    setText("brideFullName", CONFIG.couple.brideFullName);
    setText("brideOrder", CONFIG.couple.brideOrder);

    setText("ceremonySubtitle", CONFIG.ceremony.subtitle);
    setText("ceremonyTimeLabel", CONFIG.ceremony.timeLabel);
    setText("ceremonyWeekday", CONFIG.ceremony.weekday);
    setText("ceremonyDay", CONFIG.ceremony.day);
    setText("ceremonyMonth", CONFIG.ceremony.monthText);
    setText("ceremonyYear", CONFIG.ceremony.year);
    setText("ceremonyLunar", CONFIG.ceremony.lunarDate);

    setText("receptionSubtitle", CONFIG.reception.subtitle);
    setText("receptionTime", CONFIG.reception.time);
    setText("receptionWeekday", CONFIG.reception.weekday);
    setText("receptionDay", CONFIG.reception.day);
    setText("receptionMonth", CONFIG.reception.monthText);
    setText("receptionLunar", CONFIG.reception.lunarDate);
    setText("welcomeTimeVal", CONFIG.reception.welcomeTime);
    setText("partyTimeVal", CONFIG.reception.partyTime);

    const gcal = CONFIG.reception.googleCalendar;
    const addCalLink = $("addToCalendarLink");
    if (addCalLink && gcal) {
      const params = new URLSearchParams({
        action: "TEMPLATE",
        text: gcal.title,
        dates: `${gcal.start}/${gcal.end}`,
        details: gcal.details,
        location: CONFIG.venue.address,
      });
      addCalLink.href = `https://www.google.com/calendar/render?${params.toString()}`;
    }

    setText("venueAddress", CONFIG.venue.address);
    const mapIframe = $("venueMapIframe");
    if (mapIframe && CONFIG.venue.mapQuery) {
      mapIframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(CONFIG.venue.mapQuery)}&hl=vi&z=16&output=embed`;
    }
    const dirLink = $("directionsLink");
    if (dirLink) {
      dirLink.href =
        CONFIG.venue.directionsUrl ||
        `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CONFIG.venue.address)}`;
    }

    const timeline = $("scheduleTimeline");
    if (timeline && Array.isArray(CONFIG.schedule)) {
      timeline.innerHTML = "";
      CONFIG.schedule.forEach((item) => {
        const row = document.createElement("div");
        row.className = "timeline-row";

        const timeEl = document.createElement("div");
        timeEl.className = "timeline-time";
        timeEl.textContent = item.time;

        const axisEl = document.createElement("div");
        axisEl.className = "timeline-axis";
        axisEl.innerHTML = '<span class="timeline-dot"></span>';

        const eventEl = document.createElement("div");
        eventEl.className = "timeline-event";
        eventEl.textContent = item.title;

        row.append(timeEl, axisEl, eventEl);
        timeline.appendChild(row);
      });
    }

    setText("footerMessage", CONFIG.footerText);
    setText("footerCredit", CONFIG.footerCredit);
  }

  function renderCalendar() {
    const { year, month, highlightDay } = CONFIG.reception.calendar;
    setText("calendarTitle", `Tháng ${month} / ${year}`);

    const container = $("calendarDays");
    if (!container) return;
    container.innerHTML = "";

    const firstDayIndex = (new Date(year, month - 1, 1).getDay() + 6) % 7;
    const totalDays = new Date(year, month, 0).getDate();

    for (let i = 0; i < firstDayIndex; i++) {
      const empty = document.createElement("div");
      empty.className = "cal-cell";
      container.appendChild(empty);
    }

    for (let day = 1; day <= totalDays; day++) {
      const cell = document.createElement("div");
      cell.className = "cal-cell";
      if (day === highlightDay) {
        cell.classList.add("cal-cell--highlight");
        cell.innerHTML = `
          <svg class="cal-heart-bg" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">
            <path d="M18 32.2C18 32.2 4.5 23.8 4.5 13.4C4.5 8.8 8.1 5.2 12.4 5.2C15 5.2 17 6.6 18 8.6C19 6.6 21 5.2 23.6 5.2C27.9 5.2 31.5 8.8 31.5 13.4C31.5 23.8 18 32.2 18 32.2Z"/>
          </svg>
          <span class="cal-heart-num">${day}</span>
        `;
        cell.setAttribute("aria-label", `Ngày cưới ${day} tháng ${month} năm ${year}`);
      } else {
        cell.textContent = String(day);
      }
      container.appendChild(cell);
    }
  }

  function setupParallaxBackground() {
    const track = $("parallaxTrack");
    const root = $("invitationRoot");
    if (!track || !root) return;

    const motifs = [
      { src: "assets/images/phung.png", flip: false },
      { src: "assets/images/rong.png", flip: false },
      { src: "assets/images/phung.png", flip: true },
      { src: "assets/images/rong.png", flip: true },
      { src: "assets/images/phung.png", flip: false },
      { src: "assets/images/rong.png", flip: false },
      { src: "assets/images/phung.png", flip: true },
      { src: "assets/images/rong.png", flip: true },
      { src: "assets/images/phung.png", flip: false },
      { src: "assets/images/rong.png", flip: false },
    ];

    track.innerHTML = "";
    motifs.forEach((m) => {
      const img = document.createElement("img");
      img.src = m.src;
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.className = m.flip ? "parallax-motif parallax-motif--flip" : "parallax-motif";
      track.appendChild(img);
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const offset = window.scrollY * 0.14;
          track.style.transform = `translate3d(-50%, ${offset}px, 0)`;
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  const bgMusic = $("bgMusic");
  const musicBtn = $("musicToggleBtn");
  let isMusicPlaying = false;

  if (bgMusic && CONFIG.musicUrl) {
    bgMusic.src = CONFIG.musicUrl;
  }

  function syncMusicButton() {
    if (!musicBtn) return;
    musicBtn.classList.toggle("is-playing", isMusicPlaying);
    musicBtn.setAttribute("aria-pressed", String(isMusicPlaying));
    musicBtn.setAttribute("aria-label", isMusicPlaying ? "Tạm dừng nhạc" : "Phát nhạc");
  }

  async function playMusic(silent = true) {
    if (!bgMusic || !CONFIG.musicUrl) return;
    try {
      await bgMusic.play();
      isMusicPlaying = true;
      syncMusicButton();
    } catch (_) {
      isMusicPlaying = false;
      syncMusicButton();
      if (!silent) {
        showToast("Hãy đặt file music.mp3 vào thư mục assets/ để phát nhạc nền.");
      }
    }
  }

  if (musicBtn) {
    musicBtn.addEventListener("click", () => {
      if (isMusicPlaying) {
        bgMusic.pause();
        isMusicPlaying = false;
        syncMusicButton();
      } else {
        playMusic(false);
      }
    });
  }

  function setupEnvelope() {
    const overlay = $("envelopeOverlay");
    const ambientWrap = $("ambientParticles");
    const burstWrap = $("burstParticles");
    const openBtn = $("openInviteBtn");
    if (!overlay) return;

    const params = new URLSearchParams(window.location.search);
    if (params.get("open") === "1") {
      overlay.classList.add("is-hidden");
      document.body.classList.remove("is-locked");
      return;
    }

    document.body.classList.add("is-locked");

    if (ambientWrap) {
      const colors = ["#FFD4A8", "#FFBE89", "#FF9B4A", "#F6B484"];
      for (let i = 0; i < 14; i++) {
        const span = document.createElement("span");
        span.className = "ambient-char";
        span.textContent = "囍";
        span.style.left = `${4 + Math.random() * 92}%`;
        span.style.fontSize = `${14 + Math.round(Math.random() * 20)}px`;
        span.style.color = colors[i % colors.length];
        span.style.setProperty("--dur", `${17 + Math.random() * 11}s`);
        span.style.setProperty("--delay", `${-Math.random() * 20}s`);
        span.style.setProperty("--sway", `${(Math.random() - 0.5) * 70}px`);
        span.style.setProperty("--alpha", `${(0.14 + Math.random() * 0.22).toFixed(2)}`);
        ambientWrap.appendChild(span);
      }
    }

    let opened = false;
    function triggerOpen() {
      if (opened) return;
      opened = true;

      playMusic(true);

      if (burstWrap) {
        for (let i = 0; i < 18; i++) {
          const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.25;
          const dist = 110 + Math.random() * 170;
          const p = document.createElement("span");
          p.className = "burst-char";
          p.textContent = i % 3 === 0 ? "✦" : "囍";
          p.style.setProperty("--bx", `${Math.cos(angle) * dist}px`);
          p.style.setProperty("--by", `${Math.sin(angle) * dist}px`);
          p.style.setProperty("--br", `${Math.round((Math.random() - 0.5) * 140)}deg`);
          burstWrap.appendChild(p);
        }
      }

      overlay.classList.add("is-opening");

      setTimeout(() => {
        overlay.classList.add("is-hidden");
        document.body.classList.remove("is-locked");
      }, 920);
    }

    if (openBtn) {
      openBtn.addEventListener("click", triggerOpen);
    }
  }

  function setupCoverflowAlbum() {
    const stage = $("coverflowStage");
    const prevBtn = $("albumPrevBtn");
    const nextBtn = $("albumNextBtn");
    const counter = $("albumCounter");
    const photos = CONFIG.albumPhotos || [];
    if (!stage || photos.length === 0) return;

    let activeIndex = 0;
    const total = photos.length;
    stage.innerHTML = "";

    const slides = photos.map((photo, idx) => {
      const card = document.createElement("div");
      card.className = "coverflow-slide";
      card.dataset.index = String(idx);

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.alt || `Ảnh cưới ${idx + 1}`;
      img.loading = idx === 0 ? "eager" : "lazy";
      img.decoding = "async";
      card.appendChild(img);

      card.addEventListener("click", () => {
        if (idx === activeIndex) {
          goTo((activeIndex + 1) % total);
        } else {
          goTo(idx);
        }
      });

      stage.appendChild(card);
      return card;
    });

    function getWrappedOffset(index, current, len) {
      let diff = index - current;
      if (diff > len / 2) diff -= len;
      if (diff < -len / 2) diff += len;
      return diff;
    }

    function updateSlides() {
      const isMobile = window.innerWidth < 768;
      const stepX = isMobile ? 54 : 62;

      slides.forEach((slide, idx) => {
        const offset = getWrappedOffset(idx, activeIndex, total);
        const abs = Math.abs(offset);
        const dir = Math.sign(offset);

        let tx = offset * stepX;
        let tz = -abs * (isMobile ? 120 : 150);
        let ry = -dir * Math.min(abs * 38, 60);
        let sc = abs === 0 ? 1 : abs === 1 ? 0.85 : abs === 2 ? 0.71 : 0.58;
        let op = abs === 0 ? 1 : abs === 1 ? 0.78 : abs === 2 ? 0.48 : 0.22;
        let zi = 100 - abs * 15;

        if (abs > 3) {
          op = 0;
          zi = 1;
        }

        slide.style.transform = `translateX(${tx}%) translateZ(${tz}px) rotateY(${ry}deg) scale(${sc})`;
        slide.style.opacity = String(op);
        slide.style.zIndex = String(zi);
        slide.classList.toggle("is-active", abs === 0);
      });

      if (counter) {
        counter.textContent = `${activeIndex + 1} / ${total}`;
      }
    }

    function goTo(newIndex) {
      activeIndex = ((newIndex % total) + total) % total;
      updateSlides();
    }

    if (prevBtn) prevBtn.addEventListener("click", () => goTo(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goTo(activeIndex + 1));

    let startX = 0;
    let isPointerDown = false;
    stage.addEventListener("pointerdown", (e) => {
      isPointerDown = true;
      startX = e.clientX;
    });
    stage.addEventListener("pointerup", (e) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 40) {
        goTo(dx < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    });
    stage.addEventListener("pointercancel", () => {
      isPointerDown = false;
    });

    window.addEventListener("resize", updateSlides);
    updateSlides();
  }

  function setupScrollReveal() {
    const sections = document.querySelectorAll(".reveal");
    const targets = [];

    sections.forEach((section) => {
      const items = [];
      Array.from(section.children).forEach((child) => {
        if (child.classList.contains("families-grid")) {
          const cols = child.querySelectorAll(".family-col");
          const divider = child.querySelector(".family-divider");
          if (cols[0]) {
            cols[0].classList.add("reveal-item--left");
            items.push(cols[0]);
          }
          if (divider) items.push(divider);
          if (cols[1]) {
            cols[1].classList.add("reveal-item--right");
            items.push(cols[1]);
          }
        } else if (
          child.classList.contains("couple-showcase") ||
          child.classList.contains("ceremony-time-block")
        ) {
          Array.from(child.children).forEach((sub) => items.push(sub));
        } else if (child.classList.contains("schedule-stage")) {
          const rows = child.querySelectorAll(".timeline-row");
          if (rows.length > 0) {
            rows.forEach((row, rIdx) => {
              row.classList.add(rIdx % 2 === 0 ? "reveal-item--left" : "reveal-item--right");
              items.push(row);
            });
          } else {
            items.push(child);
          }
        } else {
          items.push(child);
        }
      });

      items.forEach((el, idx) => {
        el.classList.add("reveal-item");
        el.style.setProperty("--reveal-delay", `${Math.min(idx * 95, 380)}ms`);
        targets.push(el);
      });
    });

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let wave = 0;
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.08) {
            if (!el.classList.contains("is-visible")) {
              el.style.setProperty("--reveal-delay", `${Math.min(wave * 110, 440)}ms`);
              el.classList.add("is-visible");
              wave++;
            }
          } else if (!entry.isIntersecting) {
            el.style.setProperty("--reveal-delay", "0ms");
            el.classList.remove("is-visible");
          }
        });
      },
      { threshold: [0, 0.08] }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function openModal(id) {
    const modal = $(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.classList.add("is-locked");
  }

  function closeModal(id) {
    const modal = $(id);
    if (!modal) return;
    modal.hidden = true;
    const anyOpen = document.querySelector(".modal-backdrop:not([hidden])");
    const envelopeVisible = !$("envelopeOverlay")?.classList.contains("is-hidden");
    if (!anyOpen && !envelopeVisible) {
      document.body.classList.remove("is-locked");
    }
  }

  function setupModalBindings() {
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          closeModal(backdrop.id);
        }
      });
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop:not([hidden])").forEach((m) => closeModal(m.id));
      }
    });
  }

  const SHEET_API_URL = (CONFIG.googleSheetApiUrl || "").trim();

  async function postToSheet(payload) {
    if (!SHEET_API_URL) return { ok: false, skipped: true };
    const res = await fetch(SHEET_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch (_) {
      return { ok: res.ok };
    }
  }

  async function fetchWishesFromSheet() {
    if (!SHEET_API_URL) return null;
    const sep = SHEET_API_URL.includes("?") ? "&" : "?";
    const res = await fetch(`${SHEET_API_URL}${sep}action=wishes&t=${Date.now()}`, {
      cache: "no-store",
    });
    const data = await res.json();
    if (data && data.ok && Array.isArray(data.wishes)) {
      return data.wishes;
    }
    return null;
  }

  function setupRsvpModal() {
    const trigger = $("openRsvpBtn");
    const form = $("rsvpForm");
    const nameInput = $("rsvpNameInput");
    const extraFields = $("rsvpExtraFields");
    const guestCountInput = $("rsvpGuestCount");
    const noteInput = $("rsvpNoteInput");
    const submitBtn = $("rsvpSubmitBtn");
    const radios = document.querySelectorAll('input[name="rsvpStatus"]');

    if (trigger) {
      trigger.addEventListener("click", () => openModal("rsvpModal"));
    }

    function updateRsvpState() {
      const checked = document.querySelector('input[name="rsvpStatus"]:checked');
      const status = checked ? checked.value : "";
      if (extraFields) {
        extraFields.hidden = status !== "yes";
      }
      const hasName = nameInput && nameInput.value.trim().length > 0;
      if (submitBtn) {
        submitBtn.disabled = !(hasName && status);
      }
    }

    if (nameInput) nameInput.addEventListener("input", updateRsvpState);
    radios.forEach((r) => r.addEventListener("change", updateRsvpState));

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const checked = document.querySelector('input[name="rsvpStatus"]:checked');
        const name = nameInput ? nameInput.value.trim() : "";
        if (!name || !checked) return;

        const record = {
          name,
          status: checked.value,
          guests: checked.value === "yes" ? Number(guestCountInput?.value || 1) : 0,
          note: noteInput ? noteInput.value.trim() : "",
          time: formatNow(),
        };

        const originalText = submitBtn ? submitBtn.textContent : "Gửi xác nhận";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Đang gửi...";
        }

        let sheetSynced = true;
        if (SHEET_API_URL) {
          try {
            const result = await postToSheet({ action: "rsvp", ...record });
            if (!result || !result.ok) sheetSynced = false;
          } catch (_) {
            sheetSynced = false;
          }
        }

        try {
          const prev = JSON.parse(localStorage.getItem("thiep_nhatrai_rsvps") || "[]");
          prev.unshift(record);
          localStorage.setItem("thiep_nhatrai_rsvps", JSON.stringify(prev));
        } catch (_) {}

        if (submitBtn) {
          submitBtn.textContent = originalText;
        }

        form.reset();
        updateRsvpState();
        closeModal("rsvpModal");

        if (SHEET_API_URL && !sheetSynced) {
          showToast("Không kết nối được Google Sheet, đã lưu tạm phản hồi của bạn.");
        } else {
          showToast(
            record.status === "yes"
              ? `Cảm ơn ${record.name} đã xác nhận tham dự cùng gia đình!`
              : `Cảm ơn ${record.name} đã gửi phản hồi đến gia đình!`
          );
        }
      });
    }
  }

  function setupGuestbook() {
    const STORAGE_KEY = "thiep_nhatrai_wishes_v1";

    const form = $("wishForm");
    const nameInput = $("wishNameInput");
    const msgInput = $("wishMessageInput");
    const submitBtn = form ? form.querySelector('button[type="submit"]') : null;
    const feed = $("wishFeed");
    const magicBtn = $("openWishSuggestBtn");
    const suggestList = $("wishSuggestList");
    const regenBtn = $("regenerateWishBtn");

    let remoteWishes = null;
    let isLoadingRemote = false;

    function getSavedWishes() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      } catch (_) {
        return [];
      }
    }

    function getDisplayedWishes() {
      if (SHEET_API_URL && Array.isArray(remoteWishes)) {
        return remoteWishes;
      }
      return [...getSavedWishes(), ...(CONFIG.initialWishes || [])];
    }

    async function refreshRemoteWishes() {
      if (!SHEET_API_URL) return;
      isLoadingRemote = true;
      if (remoteWishes === null) renderWishes();
      try {
        const list = await fetchWishesFromSheet();
        if (list !== null) {
          remoteWishes = list;
        }
      } catch (_) {
      } finally {
        isLoadingRemote = false;
        renderWishes();
      }
    }

    function renderWishes() {
      if (!feed) return;

      if (isLoadingRemote && remoteWishes === null) {
        feed.innerHTML = '<p class="wish-empty">Đang tải lời chúc...</p>';
        return;
      }

      const items = getDisplayedWishes();
      feed.innerHTML = "";

      if (items.length === 0) {
        const empty = document.createElement("p");
        empty.className = "wish-empty";
        empty.textContent = "Chưa có lời chúc nào. Hãy là người đầu tiên gửi lời chúc đến cô dâu chú rể nhé!";
        feed.appendChild(empty);
        return;
      }

      items.forEach((w) => {
        const card = document.createElement("article");
        card.className = "wish-card";

        const head = document.createElement("div");
        head.className = "wish-card__head";

        const nameEl = document.createElement("span");
        nameEl.className = "wish-card__name";
        nameEl.textContent = w.name;

        const timeEl = document.createElement("span");
        timeEl.className = "wish-card__time";
        timeEl.textContent = w.time;

        const msgEl = document.createElement("p");
        msgEl.className = "wish-card__msg";
        msgEl.textContent = w.message;

        head.append(nameEl, timeEl);
        card.append(head, msgEl);
        feed.appendChild(card);
      });
    }

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = nameInput ? nameInput.value.trim() : "";
        const message = msgInput ? msgInput.value.trim() : "";
        if (!name || !message) {
          showToast("Vui lòng nhập đầy đủ tên và lời chúc của bạn.");
          return;
        }

        const entry = {
          id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name,
          message,
          time: formatNow(),
        };

        const origLabel = submitBtn ? submitBtn.textContent : "GỬI LỜI CHÚC";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "ĐANG GỬI...";
        }

        if (SHEET_API_URL) {
          try {
            const result = await postToSheet({ action: "add_wish", ...entry });
            if (result && result.ok) {
              const created = result.wish || entry;
              remoteWishes = [created, ...(remoteWishes || [])];
              if (nameInput) nameInput.value = "";
              if (msgInput) msgInput.value = "";
              renderWishes();
              showToast("Đã gửi lời chúc tới cô dâu chú rể!");
            } else {
              showToast("Không gửi được lên Google Sheet, vui lòng thử lại!");
            }
          } catch (_) {
            showToast("Lỗi mạng khi gửi lời chúc, vui lòng thử lại!");
          } finally {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = origLabel;
            }
          }
          return;
        }

        try {
          const saved = getSavedWishes();
          saved.unshift(entry);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        } catch (_) {}

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origLabel;
        }
        if (nameInput) nameInput.value = "";
        if (msgInput) msgInput.value = "";
        renderWishes();
        showToast("Đã gửi lời chúc tới cô dâu chú rể!");
      });
    }

    let suggestOffset = 0;
    function renderSuggestions() {
      if (!suggestList) return;
      const pool = CONFIG.wishSuggestions || [];
      suggestList.innerHTML = "";
      const count = Math.min(5, pool.length);
      for (let i = 0; i < count; i++) {
        const text = pool[(suggestOffset + i) % pool.length];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "suggest-item";
        btn.textContent = text;
        btn.addEventListener("click", () => {
          if (msgInput) {
            msgInput.value = text;
            msgInput.focus();
          }
          closeModal("wishSuggestModal");
        });
        suggestList.appendChild(btn);
      }
    }

    if (magicBtn) {
      magicBtn.addEventListener("click", () => {
        renderSuggestions();
        openModal("wishSuggestModal");
      });
    }

    if (regenBtn) {
      regenBtn.addEventListener("click", () => {
        suggestOffset = (suggestOffset + 5) % Math.max(1, (CONFIG.wishSuggestions || []).length);
        renderSuggestions();
      });
    }

    renderWishes();
    if (SHEET_API_URL) {
      refreshRemoteWishes();
    }
  }

  function drawFallbackQr(canvas, seedText) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const size = canvas.width;
    const modules = 25;
    const cell = Math.floor(size / modules);
    const pad = Math.floor((size - cell * modules) / 2);

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#111111";

    function drawFinder(gx, gy) {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          if (isBorder || isCenter) {
            ctx.fillRect(pad + (gx + c) * cell, pad + (gy + r) * cell, cell, cell);
          }
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(modules - 7, 0);
    drawFinder(0, modules - 7);

    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i++) {
      hash ^= seedText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < modules; r++) {
      for (let c = 0; c < modules; c++) {
        const inTopLeft = r < 8 && c < 8;
        const inTopRight = r < 8 && c >= modules - 8;
        const inBottomLeft = r >= modules - 8 && c < 8;
        if (inTopLeft || inTopRight || inBottomLeft) continue;

        hash ^= (r * 31 + c * 17) & 0xff;
        hash = Math.imul(hash, 16777619);
        if ((hash >>> 28) % 2 === 0) {
          ctx.fillRect(pad + c * cell, pad + r * cell, cell, cell);
        }
      }
    }
  }

  function setupGiftBoxModal() {
    const trigger = $("openGiftModalBtn");
    if (trigger) {
      trigger.addEventListener("click", () => openModal("giftModal"));
    }

    const sides = [
      {
        data: CONFIG.giftBox.groom,
        headingId: "giftGroomHeading",
        bankId: "giftGroomBank",
        accId: "giftGroomAcc",
        ownerId: "giftGroomOwner",
        imgId: "giftGroomQrImg",
        canvasId: "giftGroomQrCanvas",
        btnId: "downloadGroomQrBtn",
        filename: "QR-Chu-Re.png",
      },
      {
        data: CONFIG.giftBox.bride,
        headingId: "giftBrideHeading",
        bankId: "giftBrideBank",
        accId: "giftBrideAcc",
        ownerId: "giftBrideOwner",
        imgId: "giftBrideQrImg",
        canvasId: "giftBrideQrCanvas",
        btnId: "downloadBrideQrBtn",
        filename: "QR-Co-Dau.png",
      },
    ];

    let visibleCount = 0;
    sides.forEach((side) => {
      const info = side.data;
      const colEl = $(side.headingId)?.closest(".gift-col");
      if (!info) {
        if (colEl) colEl.hidden = true;
        return;
      }
      visibleCount++;
      if (colEl) colEl.hidden = false;

      setText(side.headingId, info.heading);
      setText(side.bankId, info.bankName);
      setText(side.accId, info.accountNumber);
      setText(side.ownerId, info.accountName);

      const accEl = $(side.accId);
      if (accEl) {
        accEl.title = "Bấm để sao chép số tài khoản";
        accEl.addEventListener("click", () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(info.accountNumber).catch(() => {});
          }
          showToast(`Đã sao chép STK: ${info.accountNumber}`);
        });
      }

      const img = $(side.imgId);
      const canvas = $(side.canvasId);
      const qrUrl =
        info.customQrImage ||
        `https://img.vietqr.io/image/${encodeURIComponent(info.bankCode)}-${encodeURIComponent(info.accountNumber)}-qr_only.png?accountName=${encodeURIComponent(info.accountName)}`;

      drawFallbackQr(canvas, `${info.bankCode}-${info.accountNumber}-${info.accountName}`);

      if (img) {
        img.hidden = true;
        if (canvas) canvas.hidden = false;

        img.addEventListener("load", () => {
          if (img.naturalWidth > 0) {
            img.hidden = false;
            if (canvas) canvas.hidden = true;
          }
        });
        img.addEventListener("error", () => {
          img.hidden = true;
          if (canvas) canvas.hidden = false;
        });
        img.src = qrUrl;
      }

      const saveBtn = $(side.btnId);
      if (saveBtn) {
        saveBtn.addEventListener("click", async () => {
          try {
            if (img && !img.hidden && img.complete && img.naturalWidth > 0) {
              const res = await fetch(qrUrl);
              const blob = await res.blob();
              const blobUrl = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = blobUrl;
              a.download = side.filename;
              a.click();
              URL.revokeObjectURL(blobUrl);
              showToast(`Đã tải xuống ${side.filename}`);
              return;
            }
          } catch (_) {
          }

          if (canvas) {
            const a = document.createElement("a");
            a.href = canvas.toDataURL("image/png");
            a.download = side.filename;
            a.click();
            showToast(`Đã tải xuống ${side.filename}`);
          }
        });
      }
    });

    const giftBody = document.querySelector(".gift-modal-body");
    if (giftBody && visibleCount === 1) {
      giftBody.style.gridTemplateColumns = "1fr";
    }
  }

  hydrateContent();
  renderCalendar();
  setupParallaxBackground();
  setupEnvelope();
  setupCoverflowAlbum();
  setupScrollReveal();
  setupModalBindings();
  setupRsvpModal();
  setupGuestbook();
  setupGiftBoxModal();
})();
