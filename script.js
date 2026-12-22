/* ==========================================================================
   ESLAM MOHAMMED ABDULLAH — PORTFOLIO INTERACTIONS (v2)
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- THEME TOGGLE ---------- */
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('portfolio_theme');
  if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }
  themeBtn?.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('portfolio_theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('portfolio_theme', 'light');
    }
  });

  /* ---------- NAVBAR SCROLL & MOBILE MENU ---------- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  hamburger?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks?.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- ACTIVE SECTION HIGHLIGHT ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');
  const activeObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navItems.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(s => activeObs.observe(s));

  /* ---------- SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    revealEls.forEach(el => revealObs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ---------- PROJECT FILTER ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      cards.forEach(card => {
        const match = f === 'all' || card.dataset.category === f;
        card.classList.toggle('hidden', !match);
        if (match) card.classList.add('visible');
      });
    });
  });

  /* ---------- PROJECT DETAILS MODAL ---------- */
  const PROJECT_DATA = {
    medical: {
      kicker: 'COMPUTER VISION · RESEARCH & EDUCATIONAL PROTOTYPE',
      title: 'Medical Image Diagnosis System (DenseNet121 + Grad-CAM)',
      summary: 'End-to-end binary chest X-ray classification prototype (Normal vs. Pneumonia on PneumoniaMNIST 224×224) engineered with leakage prevention, validation-only threshold tuning, Grad-CAM explainability, and Docker deployment.',
      image: 'assets/medical_roc_confusion_v2.png',
      imageAlt: 'ROC curve and confusion matrix for DenseNet121 clean_val_v2 evaluation',
      bullets: [
        'Trained DenseNet121 transfer-learning model using class-weighted CrossEntropyLoss and Mixed Precision (AMP) on an NVIDIA L4 GPU (Best Epoch 7/10).',
        'Applied MD5 deduplication to remove 8 train/validation duplicates (clean_val = 516, 0 cross-split overlap) and tuned Youden\'s J threshold (0.4795) strictly on validation.',
        'Held-out test set (624 images): 93.43% Accuracy, 0.9899 AUROC, 99.49% Recall, 83.33% Specificity, 90.87% Precision, 94.98% F1, 92.73% Macro-F1 (TN=195, FP=39, FN=2, TP=388).',
        'Integrated denseblock4 Grad-CAM overlays into a Streamlit dashboard, containerized with Docker, and verified with 20/20 passing pytest tests and GitHub Actions CI.'
      ],
      scope: 'Educational and research prototype only (Normal vs. Pneumonia). Not clinically validated; patient-level independence beyond the official MedMNIST benchmark split cannot be verified.',
      links: [
        { label: 'View Source Code', url: 'https://github.com/Eslammohammedd/Medical-Image-Diagnosis-System', primary: true },
        { label: 'Open Colab Notebook', url: 'https://github.com/Eslammohammedd/Medical-Image-Diagnosis-System/tree/main/notebooks' }
      ]
    },
    autonomous: {
      kicker: 'COMPUTER VISION · REAL-TIME PERCEPTION BENCHMARK',
      title: 'Autonomous Perception Dashboard (YOLOv8n + DeepSORT)',
      summary: 'Real-time traffic perception system combining pretrained YOLOv8n object detection, DeepSORT multi-object tracking (auto CPU/GPU), low-light gamma enhancement, GDPR Gaussian blurring, and interactive Plotly telemetry.',
      image: 'assets/av_perception_screenshot.png',
      imageAlt: 'Autonomous Perception Dashboard interface and tracking visualization',
      bullets: [
        'Fine-tuned YOLOv8n on KITTI 2D (6,354 clean images, 4 classes, scene-clustered 70/15/15 split, 25 epochs with AMP on NVIDIA L4).',
        'Held-out test split (952 images, 5,439 instances): mAP50 improved from 0.3155 to 0.7845 (+148.6%), mAP50-95 from 0.1633 to 0.5213 (+219.3%), and F1 from 0.3763 to 0.7733.',
        'Per-class mAP50: car 0.9348, truck 0.8549, cyclist 0.7334, pedestrian 0.6147; inference 104.47 FPS mean (9.43 ms median) on NVIDIA L4.',
        'Full perception pipeline (YOLOv8n + DeepSORT + low-light enhancement + GDPR blurring + Plotly telemetry): 72.02 FPS (10.32 ms median, 25.84 ms P95) over 1,000 frames.'
      ],
      scope: 'Monocular speed and distance estimates are approximate without camera homography calibration. Benchmarks are measured on NVIDIA L4 GPU.',
      links: [
        { label: 'View Source Code', url: 'https://github.com/Eslammohammedd/autonomous-perception-dashboard', primary: true }
      ]
    },
    elevvo: {
      kicker: 'NATURAL LANGUAGE PROCESSING · REMOTE INTERNSHIP (AUG–SEP 2025)',
      title: 'Elevvo NLP Internship Suite (8 Modular Applications)',
      summary: 'Eight production-structured NLP tasks spanning classical text classification, NER, topic modeling, extractive QA, abstractive summarization, and semantic resume-to-JD screening.',
      bullets: [
        'Verified across all 8 tasks with 31/31 passing pytest tests and a GitHub Actions CI matrix.',
        'Classical NLP: AG News 4-class classification (88.1% Accuracy & F1, Linear SVM), IMDb sentiment (85.3% Accuracy, 85.1% F1, Logistic Regression), LIAR fake news (62.5% Accuracy).',
        'Transformers: DistilBERT extractive QA on SQuAD v1.1 (74.2% F1, 57.0% Exact Match with span-selection fixes) and T5-Small summarization on CNN/DailyMail (0.317 ROUGE-1, 0.237 ROUGE-L).',
        'Semantic Resume Screening: SentenceTransformers (all-mpnet-base-v2) achieving 0.7706 mean top-1 cosine similarity across 5 sample resumes × 3 job descriptions, deployed in Streamlit.'
      ],
      scope: 'The 0.7706 figure for Task 8 is mean top-1 cosine similarity on sample resume/JD pairs, not classification accuracy.',
      links: [
        { label: 'View Source Code', url: 'https://github.com/Eslammohammedd/Elevvo-NLP-Internship', primary: true },
        { label: 'Internship Showcase', url: 'elevvo/Elevvo_Portfolio.html' }
      ]
    },
    codveda: {
      kicker: 'DATA SCIENCE & ML · REMOTE INTERNSHIP (MAY–JUN 2026)',
      title: 'Codveda Data Science Pipelines (9 Leak-Free Tasks)',
      summary: 'Nine structured data science deliverables across three difficulty levels, refactored into reproducible Scikit-learn Pipelines and ColumnTransformers.',
      bullets: [
        'House Price Regression: R² = 0.8921, RMSE = 2.8130, MAE = 2.0411 using leak-free Scikit-learn Pipelines.',
        'Classification & Deep Learning: Iris 3-class SVM (96.67% Accuracy, 96.66% Macro-F1) and TensorFlow 2.21.0 MNIST neural network (97.51% test accuracy).',
        'Time-Series & NLP: Chronological SARIMAX(1,1,1)(1,1,1,12) reducing test RMSE from 80.66 to 75.63; 5-fold stratified CV LinearSVC (char_wb 3–5) lifting held-out NLP Macro-F1 from 47.52% to 64.25%.',
        'Validated with 8/8 passing pytest tests and GitHub Actions CI.'
      ],
      links: [
        { label: 'View Source Code', url: 'https://github.com/Eslammohammedd/Codveda-Technologies-Data-Science-Intern', primary: true }
      ]
    },
    legal: {
      kicker: 'BACKEND & GENERATIVE AI · TEAM PROJECT (IN DEVELOPMENT)',
      title: 'Legal Assistant — Bilingual Arabic/English AI Backend',
      summary: 'Collaborative bilingual legal assistant pairing a Python FastAPI backend with a team-built React Native/Expo frontend.',
      bullets: [
        'Contributing to Python FastAPI REST and WebSocket endpoints for real-time bilingual (Arabic/English) interaction.',
        'Integrating Google Gemini API workflows alongside PostgreSQL persistence and Redis caching.'
      ],
      scope: 'Active team project currently in development; repository is private while under active construction.',
      links: []
    },
    instant: {
      kicker: 'APPLIED AI TRAINING · 170-HOUR DIPLOMA',
      title: 'Instant AI Diploma & Applied Colab Notebooks',
      summary: 'Hands-on machine learning, deep learning, CNN, and NLP exercises completed during the 170-hour Instant Software Solutions AI Diploma and 1-month applied training program.',
      bullets: [
        'Covers supervised/unsupervised ML, neural networks, computer vision, and NLP fundamentals in Google Colab.',
        'Backed by verified Instant Software Solutions certificates (May 2026 & Dec 2026).'
      ],
      links: [
        { label: 'View Source Code', url: 'https://github.com/Eslammohammedd/Eslam-Mohammed-Instant', primary: true },
        { label: 'Verify 170h Diploma', url: 'https://certification.instanteg.com/certificates/check/4df6f848-15ee-4476-bf8c-dace23b505d3' }
      ]
    }
  };

  const modal = document.getElementById('project-modal');
  const mKicker = document.getElementById('modal-kicker');
  const mTitle = document.getElementById('modal-title');
  const mSummary = document.getElementById('modal-summary');
  const mVisual = document.getElementById('modal-visual');
  const mBullets = document.getElementById('modal-bullets');
  const mScopeWrap = document.getElementById('modal-scope-wrap');
  const mScope = document.getElementById('modal-scope');
  const mLinks = document.getElementById('modal-links');

  let lastFocusEl = null;
  function trapFocus(container, e) {
    if (e.key !== 'Tab') return;
    const focusables = [...container.querySelectorAll('a[href], button:not([disabled]), textarea, input, [tabindex]:not([tabindex="-1"])')];
    if (!focusables.length) return;
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function openModal(key) {
    const d = PROJECT_DATA[key];
    if (!d || !modal) return;
    lastFocusEl = document.activeElement;
    mKicker.textContent = d.kicker;
    mTitle.textContent = d.title;
    mSummary.textContent = d.summary;

    if (d.image) {
      mVisual.innerHTML = `<img src="${d.image}" alt="${d.imageAlt || d.title}" />`;
      mVisual.hidden = false;
    } else {
      mVisual.innerHTML = '';
      mVisual.hidden = true;
    }

    mBullets.innerHTML = d.bullets.map(b => `<li>${b}</li>`).join('');
    if (d.scope) {
      mScope.textContent = d.scope;
      mScopeWrap.hidden = false;
    } else {
      mScopeWrap.hidden = true;
    }

    mLinks.innerHTML = (d.links || []).map(l =>
      `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="btn-card ${l.primary ? 'btn-card-primary' : ''}">${l.label}</a>`
    ).join('');

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal-close')?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    lastFocusEl?.focus?.();
  }

  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.modal));
  });
  document.querySelectorAll('[data-close-modal]').forEach(el => {
    el.addEventListener('click', closeModal);
  });
  document.addEventListener('keydown', e => {
    const activeModal = (modal && !modal.hidden) ? modal : ((recModal && !recModal.hidden) ? recModal : null);
    if (!activeModal) return;
    if (e.key === 'Escape') {
      activeModal.hidden = true;
      document.body.style.overflow = '';
      lastFocusEl?.focus?.();
    } else {
      trapFocus(activeModal, e);
    }
  });

  /* ---------- COPY EMAIL & HONEST MAILTO FORM ---------- */
  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { toast.hidden = true; }, 2600);
  }

  document.getElementById('copy-email-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('eng.eslammohammedd@gmail.com');
      showToast('Email copied: eng.eslammohammedd@gmail.com');
    } catch {
      showToast('Email: eng.eslammohammedd@gmail.com');
    }
  });

  document.getElementById('contact-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const subject = document.getElementById('sender-subject').value.trim();
    const msg = document.getElementById('sender-message').value.trim();
    const body = `Hi Eslam,\n\n${msg}\n\nBest regards,\n${name}`;
    const mailto = `mailto:eng.eslammohammedd@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    showToast('Opening your email client...');
  });

  /* ---------- RECRUITER QUICK VIEW MODAL ---------- */
  const recModal = document.getElementById('recruiter-modal');
  document.getElementById('recruiter-view-btn')?.addEventListener('click', () => {
    if (!recModal) return;
    recModal.hidden = false;
    document.body.style.overflow = 'hidden';
  });
  document.querySelectorAll('[data-close-recruiter]').forEach(el => {
    el.addEventListener('click', () => {
      if (!recModal) return;
      recModal.hidden = true;
      document.body.style.overflow = '';
    });
  });

  /* ---------- SKILL-TO-PROJECT CROSS-FILTER ---------- */
  const skillMap = window.PORTFOLIO_DATA?.skillToCategory || {};
  document.querySelectorAll('.skill-pills span').forEach(pill => {
    const cat = skillMap[pill.textContent.trim()];
    if (!cat) return;
    pill.classList.add('skill-link');
    pill.title = `Filter projects using ${pill.textContent.trim()}`;
    pill.addEventListener('click', () => {
      const targetBtn = document.querySelector(`.filter-btn[data-filter="${cat}"]`);
      targetBtn?.click();
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Filtered projects for ${pill.textContent.trim()}`);
    });
  });

  /* ---------- AI PLAYGROUND INTERACTIONS ---------- */
  const pgTabs = document.querySelectorAll('.pg-tab');
  const pgPanels = document.querySelectorAll('.pg-panel');
  pgTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      pgTabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const targetId = `pg-${tab.dataset.pg}`;
      pgPanels.forEach(p => { p.hidden = p.id !== targetId; });
    });
  });

  // Lab 1: Client-side Cosine Similarity Resume Matcher
  const resumeIn = document.getElementById('pg-resume-input');
  const jdIn = document.getElementById('pg-jd-input');
  const nlpErr = document.getElementById('pg-nlp-error');
  const nlpOut = document.getElementById('pg-nlp-output');
  const STOP = new Set(['the','and','for','with','that','this','from','using','into','across','are','was','were','have','has','our','your','you','who','can','will','all','per','not']);

  function tokenize(txt) {
    return (txt.toLowerCase().match(/[a-z0-9+#.-]{2,}/g) || []).filter(w => !STOP.has(w));
  }
  function cosineSim(aTokens, bTokens) {
    const fa = new Map(), fb = new Map();
    aTokens.forEach(t => fa.set(t, (fa.get(t) || 0) + 1));
    bTokens.forEach(t => fb.set(t, (fb.get(t) || 0) + 1));
    let dot = 0, na = 0, nb = 0;
    fa.forEach((v, k) => { na += v * v; if (fb.has(k)) dot += v * fb.get(k); });
    fb.forEach(v => { nb += v * v; });
    if (!na || !nb) return { score: 0, shared: [] };
    const shared = [...fa.keys()].filter(k => fb.has(k)).slice(0, 14);
    return { score: dot / (Math.sqrt(na) * Math.sqrt(nb)), shared };
  }

  document.querySelectorAll('[data-nlp-sample]').forEach(btn => {
    btn.addEventListener('click', () => {
      const sample = window.PORTFOLIO_DATA?.playground?.nlpSamples?.[btn.dataset.nlpSample];
      if (!sample || !resumeIn || !jdIn) return;
      resumeIn.value = sample.resume;
      jdIn.value = sample.jd;
      if (nlpErr) nlpErr.hidden = true;
    });
  });

  document.getElementById('pg-run-nlp')?.addEventListener('click', () => {
    if (!resumeIn || !jdIn || !nlpOut || !nlpErr) return;
    const r = resumeIn.value.trim(), j = jdIn.value.trim();
    if (r.length < 15 || j.length < 15) {
      nlpErr.textContent = 'Please provide at least 15 characters in both Resume and Job Description (or click an Example button).';
      nlpErr.hidden = false;
      nlpOut.hidden = true;
      return;
    }
    nlpErr.hidden = true;
    const { score, shared } = cosineSim(tokenize(r), tokenize(j));
    const pct = (score * 100).toFixed(1);
    nlpOut.innerHTML = `
      <div class="metric-strip">
        <span><strong>${pct}%</strong> Token Cosine Similarity</span>
        <span><strong>${shared.length}</strong> Shared Terms</span>
        <span>Mode: <strong>Client-Side Interactive Demo</strong></span>
      </div>
      <div class="tech-list">${shared.map(s => `<span>${s}</span>`).join('') || '<span>No direct keyword overlap</span>'}</div>
      <p class="form-note">Transparent note: This in-browser demo uses lightweight token cosine similarity. For dense semantic embeddings (all-mpnet-base-v2), see Elevvo NLP Task 8 on GitHub.</p>
    `;
    nlpOut.hidden = false;
  });

  document.getElementById('pg-reset-nlp')?.addEventListener('click', () => {
    if (resumeIn) resumeIn.value = '';
    if (jdIn) jdIn.value = '';
    if (nlpOut) { nlpOut.hidden = true; nlpOut.innerHTML = ''; }
    if (nlpErr) nlpErr.hidden = true;
  });

  // Lab 2: Medical Threshold & Visual Explorer
  const medSlider = document.getElementById('pg-thresh-slider');
  const medVal = document.getElementById('pg-thresh-val');
  const medMetrics = document.getElementById('pg-thresh-metrics');
  const medNote = document.getElementById('pg-thresh-note');
  const medPts = window.PORTFOLIO_DATA?.playground?.medicalThresholds || [];

  function renderMedThresh(idx) {
    const p = medPts[idx];
    if (!p || !medVal || !medMetrics || !medNote) return;
    medVal.textContent = idx === 2 ? '0.4795 (Validation-Tuned Youden\'s J)' : `${p.t.toFixed(2)} (Illustrative Tradeoff Point)`;
    medMetrics.innerHTML = `<span><strong>${p.recall}%</strong> Recall</span><span><strong>${p.specificity}%</strong> Specificity</span><span><strong>${p.f1}%</strong> F1</span><span><strong>0.9899</strong> AUROC</span>`;
    medNote.textContent = p.note;
  }
  if (medSlider && medPts.length) {
    renderMedThresh(Number(medSlider.value));
    medSlider.addEventListener('input', () => renderMedThresh(Number(medSlider.value)));
  }

  document.querySelectorAll('[data-med-img]').forEach(btn => {
    btn.addEventListener('click', () => {
      const img = document.getElementById('pg-med-preview');
      if (img) img.src = btn.dataset.medImg;
      document.querySelectorAll('[data-med-img]').forEach(b => b.classList.remove('btn-card-primary'));
      btn.classList.add('btn-card-primary');
    });
  });

  // Lab 3: Autonomous Vision On-Demand GIF
  document.getElementById('pg-load-av-gif')?.addEventListener('click', e => {
    const wrap = document.getElementById('pg-av-gif-wrap');
    if (!wrap) return;
    wrap.innerHTML = '<img src="assets/av_perception_demo.gif" alt="Recorded YOLOv8n and DeepSORT traffic perception clip" style="border-radius:10px;border:1px solid var(--border);width:100%;" />';
    wrap.hidden = false;
    e.target.disabled = true;
    e.target.textContent = 'Recorded Demo Loaded';
  });

  /* ---------- VIEW ALL CERTIFICATIONS TOGGLE ---------- */
  const toggleCertsBtn = document.getElementById('toggle-certs-btn');
  const extraCerts = document.querySelectorAll('.cert-extra');
  toggleCertsBtn?.addEventListener('click', () => {
    const expanded = toggleCertsBtn.getAttribute('aria-expanded') === 'true';
    extraCerts.forEach(c => {
      c.hidden = expanded;
      if (!expanded) c.classList.add('visible');
    });
    toggleCertsBtn.setAttribute('aria-expanded', String(!expanded));
    toggleCertsBtn.textContent = expanded ? 'View All Certifications (9)' : 'Show Top 6 Certifications';
  });
})();
