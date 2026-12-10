// Portfolio interactions: mobile navigation, scroll spy, reveal animations,
// screenshot lightbox, graphic design filter, copy actions, and mailto composer.

(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  // 1. Mobile Navigation Drawer
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setMenuOpen(open) {
    if (!navToggle || !navMenu) return;
    navMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.contains("is-open");
      setMenuOpen(!isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  // 2. Active Navigation Highlight on Scroll
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", matches);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  // 3. Subtle Scroll Reveal
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  function revealVisibleAndAbove() {
    const vh = window.innerHeight || 800;
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.96) {
        el.classList.add("is-visible");
      }
    });
  }

  if ("IntersectionObserver" in window && revealEls.length) {
    revealVisibleAndAbove();
    const revObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02 }
    );
    revealEls.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        revObserver.observe(el);
      }
    });
    window.addEventListener("hashchange", () => setTimeout(revealVisibleAndAbove, 60));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Project Screenshot Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  let lastTrigger = null;

  function openLightbox(trigger) {
    if (!lightbox || !lightboxImg) return;
    lastTrigger = trigger;
    lightboxImg.src = trigger.dataset.src || "";
    lightboxImg.alt = trigger.dataset.alt || "Project screenshot";
    if (lightboxTitle) lightboxTitle.textContent = trigger.dataset.title || "Screenshot";
    if (lightboxCaption) lightboxCaption.textContent = trigger.dataset.caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  document.querySelectorAll(".shot-trigger").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn));
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  // 5. Creative Work Filter
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const creativeCards = Array.from(document.querySelectorAll(".creative-card"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle("active", isSelected);
        b.setAttribute("aria-pressed", String(isSelected));
      });
      creativeCards.forEach((card) => {
        const match = cat === "all" || card.dataset.category === cat;
        card.hidden = !match;
      });
    });
  });

  // 6. Copy Contact Helpers
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      const originalText = btn.textContent;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = originalText;
        }, 1600);
      } catch {
        btn.textContent = "Select & Copy";
        setTimeout(() => {
          btn.textContent = originalText;
        }, 1600);
      }
    });
  });

  // 7. Client-Side Email Composer (opens mailto cleanly)
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const subject = document.getElementById("senderSubject").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      if (!name || !email || !message) {
        if (formStatus) formStatus.textContent = "Please fill in your name, email, and message.";
        return;
      }

      const fullSubject = subject || `Internship / Portfolio Inquiry from ${name}`;
      const body = `Hi Nayan,\n\n${message}\n\nFrom: ${name}\nReply-To: ${email}`;
      const mailtoUrl =
        `mailto:nayanpatil.graphics@gmail.com?subject=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(body)}`;

      if (formStatus) {
        formStatus.textContent = "Opening your email app with your pre-filled message...";
      }
      window.location.href = mailtoUrl;
    });
  }
})();
