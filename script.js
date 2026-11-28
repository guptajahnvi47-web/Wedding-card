document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     CONFIG: Couple's WhatsApp Number (with country code, no +)
     Example: "919876543210". Leave empty to let guest pick contact.
     ========================================================= */
  const COUPLE_WHATSAPP_NUMBER = "";

  /* =========================================================
     1. WORD-BY-WORD SHLOKA FADE-IN
     ========================================================= */
  const prepareWordFade = (el) => {
    const nodes = Array.from(el.childNodes);
    const fragment = document.createDocumentFragment();
    let wordIndex = 0;

    nodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const tokens = node.textContent.split(/(\s+)/);
        tokens.forEach((token) => {
          if (!token) return;
          if (/^\s+$/.test(token)) {
            fragment.appendChild(document.createTextNode(token));
          } else {
            const span = document.createElement("span");
            span.className = "fade-word";
            span.textContent = token;
            span.dataset.wordIdx = String(wordIndex++);
            fragment.appendChild(span);
          }
        });
      } else {
        fragment.appendChild(node.cloneNode(true));
      }
    });

    el.innerHTML = "";
    el.appendChild(fragment);
  };

  document.querySelectorAll("[data-word-fade]").forEach(prepareWordFade);

  const triggerWordFade = (el) => {
    if (el.dataset.animated === "true") return;
    el.dataset.animated = "true";
    const offset = Number(el.dataset.delayOffset || 0);
    el.querySelectorAll(".fade-word").forEach((word, i) => {
      setTimeout(() => word.classList.add("is-visible"), offset + i * 110);
    });
  };

  /* =========================================================
     2. GENTLE SCROLL REVEAL OBSERVER
     ========================================================= */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;

        if (el.hasAttribute("data-word-fade")) {
          triggerWordFade(el);
        } else {
          const delay = Number(el.dataset.delay || 0);
          setTimeout(() => el.classList.add("is-visible"), delay);
        }
        revealObserver.unobserve(el);
      });
    },
    { threshold: 0.2 }
  );

  document
    .querySelectorAll(".reveal-up, .reveal-scale, [data-word-fade]")
    .forEach((el) => revealObserver.observe(el));

  /* =========================================================
     3. ROSE & LOTUS PETALS SHOWER (~7 SECONDS)
     ========================================================= */
  const petalLayer = document.getElementById("petalLayer");

  const PETAL_SHAPES = [
    // Rose petal (deep crimson / soft rose)
    {
      fill: "#c93b52",
      path: "M12 2 C18 4, 22 11, 18 19 C14 24, 6 22, 4 15 C2 9, 7 3, 12 2 Z",
    },
    {
      fill: "#df5f73",
      path: "M12 2 C19 5, 21 13, 16 20 C11 23, 5 19, 4 12 C4 6, 8 2, 12 2 Z",
    },
    // Lotus petal (blush pink / soft gold tip)
    {
      fill: "#f2a7bb",
      path: "M12 1 C16 6, 19 13, 12 23 C5 13, 8 6, 12 1 Z",
    },
    {
      fill: "#f7c7d4",
      path: "M12 2 C17 7, 18 14, 12 22 C6 14, 7 7, 12 2 Z",
    },
  ];

  const launchPetals = () => {
    if (!petalLayer) return;
    const totalPetals = 105;

    for (let i = 0; i < totalPetals; i++) {
      const petal = document.createElement("div");
      petal.className = "petal";

      const shape = PETAL_SHAPES[i % PETAL_SHAPES.length];
      const size = 12 + Math.random() * 18;
      const leftPct = Math.random() * 98;
      // Instant lush first wave, followed by continuous waves over ~2.2s
      const delay = i < 32 ? Math.random() * 0.2 : 0.2 + Math.random() * 2.1;
      const duration = 5.0 + Math.random() * 2.0;
      const swayX = (Math.random() - 0.5) * 90;
      const swayEnd = swayX + (Math.random() - 0.5) * 70;
      const rotMid = 120 + Math.random() * 160;
      const rotEnd = rotMid + 140 + Math.random() * 180;

      petal.style.left = `${leftPct}vw`;
      petal.style.width = `${size}px`;
      petal.style.height = `${size}px`;
      petal.style.animationDelay = `${delay.toFixed(2)}s`;
      petal.style.setProperty("--fall-duration", `${duration.toFixed(2)}s`);
      petal.style.setProperty("--sway-x", `${swayX.toFixed(0)}px`);
      petal.style.setProperty("--sway-end", `${swayEnd.toFixed(0)}px`);
      petal.style.setProperty("--rot-mid", `${rotMid.toFixed(0)}deg`);
      petal.style.setProperty("--rot-end", `${rotEnd.toFixed(0)}deg`);

      petal.innerHTML = `<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path d="${shape.path}" fill="${shape.fill}" opacity="0.92"/></svg>`;

      petalLayer.appendChild(petal);

      setTimeout(() => {
        petal.remove();
      }, (delay + duration + 0.3) * 1000);
    }
  };

  /* =========================================================
     4. ROLLED PAPER SCROLL (VD MONOGRAM)
     ========================================================= */
  const parchmentScroll = document.getElementById("parchmentScroll");
  const scrollReclose = document.getElementById("scrollReclose");

  const toggleScroll = (forceState) => {
    if (!parchmentScroll) return;
    const isOpen =
      typeof forceState === "boolean"
        ? forceState
        : !parchmentScroll.classList.contains("is-open");
    parchmentScroll.classList.toggle("is-open", isOpen);
    parchmentScroll.setAttribute("aria-expanded", String(isOpen));

    if (isOpen) {
      launchPetals();
    }
  };

  if (parchmentScroll) {
    parchmentScroll.addEventListener("click", (e) => {
      if (e.target === scrollReclose || e.target.closest("#calendarBtn")) return;
      if (!parchmentScroll.classList.contains("is-open")) {
        toggleScroll(true);
      }
    });

    parchmentScroll.addEventListener("keydown", (e) => {
      if (e.target.closest("#calendarBtn")) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleScroll();
      }
    });
  }

  if (scrollReclose) {
    scrollReclose.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleScroll(false);
    });
  }

  /* =========================================================
     5. CAROUSEL DOTS SYNC
     ========================================================= */
  const initCarouselDots = (carouselId, dotsId, itemSelector) => {
    const carousel = document.getElementById(carouselId);
    const dotsWrap = document.getElementById(dotsId);
    if (!carousel || !dotsWrap) return;

    const items = Array.from(carousel.querySelectorAll(itemSelector));
    dotsWrap.innerHTML = "";
    const dots = items.map((_, idx) => {
      const dot = document.createElement("span");
      dot.className = "carousel-dot" + (idx === 0 ? " is-active" : "");
      dotsWrap.appendChild(dot);
      return dot;
    });

    const updateActiveDot = () => {
      const center = carousel.scrollLeft + carousel.clientWidth / 2;
      let closestIdx = 0;
      let closestDist = Infinity;

      items.forEach((item, idx) => {
        const itemCenter = item.offsetLeft + item.offsetWidth / 2;
        const dist = Math.abs(center - itemCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      dots.forEach((d, idx) => d.classList.toggle("is-active", idx === closestIdx));
    };

    carousel.addEventListener("scroll", updateActiveDot, { passive: true });
  };

  initCarouselDots("eventsCarousel", "eventsDots", ".event-slide");
  initCarouselDots("photoCarousel", "photoDots", ".photo-slide");

  /* =========================================================
     6. FULLSCREEN EVENT MODAL
     ========================================================= */
  const EVENTS_DATA = [
    {
      name: "Chota Ganesh",
      date: "Thursday, 11th February 2027",
      time: "7:00 AM",
      venue: "D-3, Gokul Dham Society, Banswara",
      mapUrl: "https://share.google/Mk00OE75WNtYQfA41",
      note: "An auspicious morning prayer invoking Lord Ganesha's blessings at home.",
      palette: [
        { name: "Saffron Marigold", hex: "#e07a2b" },
        { name: "Cream", hex: "#fbf5e6", border: true },
        { name: "Kumkum Red", hex: "#b22222" },
      ],
    },
    {
      name: "Mehndi",
      date: "Saturday, 13th February 2027",
      time: "Full Day",
      venue: "D-3, Gokul Dham Society, Banswara",
      mapUrl: "https://share.google/Mk00OE75WNtYQfA41",
      note: "A joyful day of henna, folk songs, and warm family moments. Dress code: Shades of green.",
      palette: [
        { name: "Deep Mehndi", hex: "#1f4d2e" },
        { name: "Sage Green", hex: "#4d8055" },
        { name: "Pistachio", hex: "#9ec18d" },
      ],
    },
    {
      name: "Haldi",
      date: "Sunday, 14th February 2027",
      time: "10:00 AM",
      venue: "Bhavardeep Vatika, Banswara",
      mapUrl: "https://share.google/JrddhgouofvQJDeZh",
      note: "Turmeric, marigold petals, and morning sunshine. Dress code: Yellow and white.",
      palette: [
        { name: "Turmeric Yellow", hex: "#f2c12e" },
        { name: "Soft Marigold", hex: "#ffe37a" },
        { name: "Pure White", hex: "#ffffff", border: true },
      ],
    },
    {
      name: "Sangeet",
      date: "Sunday, 14th February 2027",
      time: "7:00 PM",
      venue: "Bhavardeep Vatika, Banswara",
      mapUrl: "https://share.google/JrddhgouofvQJDeZh",
      note: "An evening of music, dance, and celebration under the stars. Dress code: Jewel tones.",
      palette: [
        { name: "Peacock Emerald", hex: "#0f5257" },
        { name: "Ruby Wine", hex: "#6b1d45" },
        { name: "Royal Sapphire", hex: "#1b3668" },
      ],
    },
    {
      name: "Tilak Sanskar",
      date: "Monday, 15th February 2027",
      time: "4:00 PM",
      venue: "Royal Kesari, Banswara",
      mapUrl: "https://share.google/wVI9zUj1gC9MTOlRC",
      note: "A sacred afternoon ritual welcoming the families with honour and blessings.",
      palette: [
        { name: "Saffron Silk", hex: "#d96b27" },
        { name: "Sandalwood", hex: "#d2b48c" },
        { name: "Gold", hex: "#c69f4b" },
      ],
    },
    {
      name: "Reception",
      date: "Monday, 15th February 2027",
      time: "Evening Celebrations",
      venue: "Royal Kesari, Banswara",
      mapUrl: "https://share.google/wVI9zUj1gC9MTOlRC",
      note: "Join us for a grand evening of warmth, dinner, and heartfelt wishes.",
      palette: [
        { name: "Ivory Pearl", hex: "#f5efe0", border: true },
        { name: "Sage Olive", hex: "#556b2f" },
        { name: "Burnished Gold", hex: "#b8860b" },
      ],
    },
    {
      name: "Shubh Vivah",
      date: "Tuesday, 16th February 2027",
      time: "Shadi Ceremony",
      venue: "Royal Kesari, Banswara",
      mapUrl: "https://share.google/wVI9zUj1gC9MTOlRC",
      note: "The sacred wedding ceremony uniting Vedang & Darshani forever. Dress code: Royal pastels.",
      palette: [
        { name: "Blush Rose", hex: "#e8c5c8" },
        { name: "Pastel Sage", hex: "#c7d6c1" },
        { name: "Champagne Beige", hex: "#e6d5b8" },
      ],
    },
  ];

  const eventModal = document.getElementById("eventModal");
  const modalClose = document.getElementById("modalClose");
  const modalEventDate = document.getElementById("modalEventDate");
  const modalEventName = document.getElementById("modalEventName");
  const modalEventTime = document.getElementById("modalEventTime");
  const modalEventVenue = document.getElementById("modalEventVenue");
  const modalPalette = document.getElementById("modalPalette");
  const modalEventNote = document.getElementById("modalEventNote");
  const modalMapLink = document.getElementById("modalMapLink");

  const openEventModal = (index) => {
    const ev = EVENTS_DATA[index];
    if (!ev || !eventModal) return;

    modalEventDate.textContent = ev.date;
    modalEventName.textContent = ev.name;
    modalEventTime.textContent = ev.time;
    modalEventVenue.textContent = ev.venue;
    modalEventNote.textContent = ev.note;
    modalMapLink.href = ev.mapUrl;

    modalPalette.innerHTML = "";
    ev.palette.forEach((c) => {
      const chip = document.createElement("span");
      chip.className = "palette-chip";
      const dot = document.createElement("i");
      dot.className = "dot";
      dot.style.background = c.hex;
      if (c.border) dot.style.border = "1px solid #c69f4b";
      chip.appendChild(dot);
      chip.appendChild(document.createTextNode(c.name));
      modalPalette.appendChild(chip);
    });

    eventModal.hidden = false;
    eventModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeEventModal = () => {
    if (!eventModal) return;
    eventModal.hidden = true;
    eventModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".event-card").forEach((card) => {
    const idx = Number(card.dataset.eventIndex);
    card.addEventListener("click", () => openEventModal(idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEventModal(idx);
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeEventModal);
  if (eventModal) {
    eventModal.addEventListener("click", (e) => {
      if (e.target === eventModal) closeEventModal();
    });
  }

  /* =========================================================
     7. PHOTO LIGHTBOX
     ========================================================= */
  const photoModal = document.getElementById("photoModal");
  const photoModalClose = document.getElementById("photoModalClose");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  const closePhotoModal = () => {
    if (!photoModal) return;
    photoModal.hidden = true;
    photoModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".photo-slide").forEach((slide) => {
    const openPhoto = () => {
      const img = slide.querySelector("img");
      const cap = slide.querySelector("figcaption");
      if (!img || !photoModal) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = cap ? cap.textContent : "";
      photoModal.hidden = false;
      photoModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    };

    slide.addEventListener("click", openPhoto);
    slide.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPhoto();
      }
    });
  });

  if (photoModalClose) photoModalClose.addEventListener("click", closePhotoModal);
  if (photoModal) {
    photoModal.addEventListener("click", (e) => {
      if (e.target === photoModal) closePhotoModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeEventModal();
      closePhotoModal();
    }
  });

  /* =========================================================
     8. SEND YOUR WISHES ON WHATSAPP (PROMPT 4)
     ========================================================= */
  const wishesForm = document.getElementById("wishesForm");
  if (wishesForm) {
    wishesForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("wishName")?.value || "").trim();
      const msg = (document.getElementById("wishMessage")?.value || "").trim();
      if (!name || !msg) return;

      const fullText = `Warmest wedding wishes for Vedang & Darshani! 💐\n\n"${msg}"\n— ${name}`;
      const encoded = encodeURIComponent(fullText);
      const cleanNumber = COUPLE_WHATSAPP_NUMBER.replace(/\D/g, "");
      const waUrl = cleanNumber
        ? `https://wa.me/${cleanNumber}?text=${encoded}`
        : `https://wa.me/?text=${encoded}`;

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  /* =========================================================
     9. SHARE YOUR PHOTOS ALBUM UPLOAD (PROMPT 5)
     ========================================================= */
  const guestPhotoInput = document.getElementById("guestPhotoInput");
  const uploadProgressWrap = document.getElementById("uploadProgressWrap");
  const uploadProgressBar = document.getElementById("uploadProgressBar");
  const uploadPercentText = document.getElementById("uploadPercentText");
  const uploadStatusText = document.getElementById("uploadStatusText");
  const uploadGrid = document.getElementById("uploadGrid");

  if (guestPhotoInput && uploadGrid) {
    guestPhotoInput.addEventListener("change", () => {
      const files = Array.from(guestPhotoInput.files || []);
      if (!files.length) return;

      uploadProgressWrap.hidden = false;
      uploadProgressBar.style.width = "0%";
      uploadPercentText.textContent = "0%";
      uploadStatusText.textContent = `Adding ${files.length} photo${files.length > 1 ? "s" : ""}...`;

      const thumbs = files.map((file) => {
        const thumb = document.createElement("div");
        thumb.className = "upload-thumb";

        const img = document.createElement("img");
        img.src = URL.createObjectURL(file);
        img.alt = file.name;

        const tick = document.createElement("span");
        tick.className = "upload-tick";
        tick.textContent = "✓";

        thumb.appendChild(img);
        thumb.appendChild(tick);
        uploadGrid.appendChild(thumb);
        return thumb;
      });

      let completed = 0;
      thumbs.forEach((thumb, idx) => {
        setTimeout(() => {
          thumb.classList.add("is-done");
          completed++;
          const pct = Math.round((completed / thumbs.length) * 100);
          uploadProgressBar.style.width = `${pct}%`;
          uploadPercentText.textContent = `${pct}%`;

          if (completed === thumbs.length) {
            uploadStatusText.textContent = "All photos added ✓";
          }
        }, 320 * (idx + 1));
      });

      guestPhotoInput.value = "";
    });
  }

  /* =========================================================
     10. RSVP FORM HANDLER
     ========================================================= */
  const rsvpForm = document.getElementById("rsvpForm");
  const rsvpSuccess = document.getElementById("rsvpSuccess");
  const rsvpSuccessMsg = document.getElementById("rsvpSuccessMsg");
  const rsvpReset = document.getElementById("rsvpReset");

  if (rsvpForm && rsvpSuccess) {
    rsvpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(rsvpForm);
      const name = (data.get("guestName") || "Dear Guest").toString().trim();
      const count = data.get("guestCount") || "1";
      const status = data.get("attending") || "Joyfully Accepts";

      rsvpSuccessMsg.textContent =
        status === "Joyfully Accepts"
          ? `Thank you, ${name}! We have noted ${count} guest(s) and can't wait to celebrate with you in Banswara.`
          : `Thank you, ${name}, for sending your warm wishes to Vedang & Darshani.`;

      rsvpForm.hidden = true;
      rsvpSuccess.hidden = false;
    });

    if (rsvpReset) {
      rsvpReset.addEventListener("click", () => {
        rsvpSuccess.hidden = true;
        rsvpForm.hidden = false;
      });
    }
  }
});
