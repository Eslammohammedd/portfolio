(() => {
  'use strict';

  const THEME_KEY = 'eslam_portfolio_theme';
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- THEME SYSTEM (prefers-color-scheme + localStorage) ---------- */
  const themeBtn = document.getElementById('theme-toggle');
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      if (themeBtn) {
        themeBtn.textContent = 'Light mode';
        themeBtn.setAttribute('aria-pressed', 'true');
      }
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeBtn) {
        themeBtn.textContent = 'Dark mode';
        themeBtn.setAttribute('aria-pressed', 'false');
      }
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  const initialTheme = savedTheme
    ? savedTheme
    : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(initialTheme);

  themeBtn?.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener?.('change', (e) => {
      if (!localStorage.getItem(THEME_KEY)) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  /* ---------- ACCESSIBLE MOBILE NAVIGATION ---------- */
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');

  function closeMobileMenu({ returnFocus = false } = {}) {
    if (!navLinks || !menuBtn) return;
    if (!navLinks.classList.contains('open')) return;
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus) menuBtn.focus();
  }

  menuBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => closeMobileMenu({ returnFocus: false }));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks?.classList.contains('open')) {
      closeMobileMenu({ returnFocus: true });
    }
  });

  document.addEventListener('click', (e) => {
    if (!navLinks?.classList.contains('open')) return;
    const target = e.target;
    if (navLinks.contains(target) || menuBtn?.contains(target)) return;
    closeMobileMenu({ returnFocus: false });
  });

  /* ---------- HERO INTERACTIVE VIDEO & SHOWCASE ---------- */
  const heroVideo = document.getElementById('hero-video');
  const heroImg = document.getElementById('hero-showcase-img');
  const videoCtrlBtn = document.getElementById('video-toggle-btn');
  const scLabel = document.getElementById('hero-showcase-label');
  const scMetric = document.getElementById('hero-showcase-metric');

  let userPausedVideo = reducedMotion;

  function syncVideoButton() {
    if (!heroVideo || !videoCtrlBtn) return;
    const paused = heroVideo.paused;
    videoCtrlBtn.textContent = paused ? 'Play clip' : 'Pause clip';
    videoCtrlBtn.setAttribute('aria-pressed', String(!paused));
  }

  if (heroVideo) {
    if (reducedMotion) {
      heroVideo.pause();
      syncVideoButton();
    } else {
      heroVideo.play().then(syncVideoButton).catch(syncVideoButton);
    }

    videoCtrlBtn?.addEventListener('click', () => {
      if (heroVideo.paused) {
        userPausedVideo = false;
        heroVideo.play().then(syncVideoButton).catch(syncVideoButton);
      } else {
        userPausedVideo = true;
        heroVideo.pause();
        syncVideoButton();
      }
    });

    if ('IntersectionObserver' in window) {
      const videoObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!heroVideo || heroVideo.hidden) return;
            if (!entry.isIntersecting) {
              heroVideo.pause();
              syncVideoButton();
            } else if (!userPausedVideo && !reducedMotion) {
              heroVideo.play().then(syncVideoButton).catch(syncVideoButton);
            }
          });
        },
        { threshold: 0.25 }
      );
      videoObs.observe(heroVideo);
    }

    document.addEventListener('visibilitychange', () => {
      if (!heroVideo || heroVideo.hidden) return;
      if (document.hidden) {
        heroVideo.pause();
        syncVideoButton();
      } else if (!userPausedVideo && !reducedMotion) {
        heroVideo.play().then(syncVideoButton).catch(syncVideoButton);
      }
    });
  }

  const HERO_VIEWS = {
    kitti: {
      mode: 'video',
      label: 'Fine-Tuned YOLOv8n (KITTI 4-Class)',
      metric: '0.7845 mAP50 (+148.6%) · 39.60 FPS with DeepSORT on L4',
    },
    med: {
      mode: 'image',
      src: 'assets/medical_gradcam_samples_v2.webp',
      alt: 'DenseNet121 chest X-ray Grad-CAM visual explanations showing normal and pneumonia predictions',
      label: 'DenseNet121 Chest X-Ray Grad-CAM',
      metric: '0.9899 AUROC · 93.43% Accuracy',
    },
  };

  document.querySelectorAll('.sc-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.sc-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const v = HERO_VIEWS[tab.dataset.view];
      if (!v) return;

      if (v.mode === 'video' && heroVideo && heroImg) {
        heroImg.hidden = true;
        heroVideo.hidden = false;
        if (videoCtrlBtn) videoCtrlBtn.hidden = false;
        if (!userPausedVideo && !reducedMotion) {
          heroVideo.play().then(syncVideoButton).catch(syncVideoButton);
        }
      } else if (v.mode === 'image' && heroVideo && heroImg) {
        heroVideo.pause();
        heroVideo.hidden = true;
        if (videoCtrlBtn) videoCtrlBtn.hidden = true;
        heroImg.src = v.src;
        heroImg.alt = v.alt;
        heroImg.hidden = false;
      }

      if (scLabel) scLabel.textContent = v.label;
      if (scMetric) scMetric.textContent = v.metric;
    });
  });

  /* ---------- PROJECT MEDIA SWITCHERS ---------- */
  document.querySelectorAll('.media-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetImg = document.getElementById(btn.dataset.target);
      if (!targetImg) return;
      targetImg.src = btn.dataset.src;
      if (btn.dataset.alt) targetImg.alt = btn.dataset.alt;
      btn.parentElement?.querySelectorAll('.media-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
    });
  });

  /* ---------- VIEW ALL CERTIFICATIONS ---------- */
  const certBtn = document.getElementById('cert-toggle-btn');
  const extraCerts = document.querySelectorAll('.cert-extra');
  certBtn?.addEventListener('click', () => {
    const expanded = certBtn.getAttribute('aria-expanded') === 'true';
    extraCerts.forEach((c) => { c.hidden = expanded; });
    certBtn.setAttribute('aria-expanded', String(!expanded));
    certBtn.textContent = expanded ? 'View All Certifications (9)' : 'Show Top 6 Certifications';
  });

  /* ---------- COPY EMAIL ---------- */
  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { toast.hidden = true; }, 2400);
  }
  document.getElementById('copy-email-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('eng.eslammohammedd@gmail.com');
      showToast('Copied eng.eslammohammedd@gmail.com');
    } catch {
      showToast('Email: eng.eslammohammedd@gmail.com');
    }
  });

  /* ---------- ACTIVE NAV HIGHLIGHT ---------- */
  const navItems = document.querySelectorAll('.nav-link');
  if ('IntersectionObserver' in window && navItems.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          navItems.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    document.querySelectorAll('main section[id]').forEach((s) => obs.observe(s));
  }
})();
