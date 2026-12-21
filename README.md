# Eslam Mohammed Abdullah — AI & Machine Learning Portfolio

Static, zero-framework, high-performance engineering portfolio showcasing verified **Computer Vision**, **NLP**, **Machine Learning**, and **FastAPI** projects backed by reproducible benchmarks and automated `pytest` CI.

## Project Structure

```text
.
├── index.html                        # Main landing page (Hero, About, Projects, AI Playground, Experience, Skills, Certs, Contact)
├── style.css                         # Precision engineering design system (Dark/Light themes, WCAG-conscious contrast, responsive)
├── script.js                         # Theme toggle, project filters, modals, Recruiter Quick View, AI Playground labs
├── data/
│   └── portfolio-data.js             # Structured data layer (profile, skill-to-project map, playground presets)
├── projects/
│   ├── medical-image-diagnosis.html  # Case Study: DenseNet121 + Grad-CAM (clean_val_v2)
│   ├── autonomous-perception.html    # Case Study: YOLOv8n + DeepSORT (NVIDIA L4 1,000-frame benchmark)
│   └── elevvo-codveda.html           # Case Study: Elevvo NLP (8 tasks) & Codveda Data Science (9 tasks)
├── assets/                           # Verified Phase 3C plots, dashboard screenshots, on-demand GIF, 1-page Resume PDF
├── elevvo/                           # Archived Elevvo interactive showcase & final report PDF
├── tests/
│   └── qa_audit.py                   # Automated local link, SEO, accessibility, and secret-scan QA suite
├── favicon.svg                       # Custom SVG favicon
├── robots.txt                        # Search engine crawl rules
├── sitemap.xml                       # XML sitemap
└── 404.html                          # Custom not-found page
```

## Local Setup & Testing

No build step or external Node packages are required:

```bash
# Serve locally
python -m http.server 8000

# Run automated QA, link validation, SEO/A11y check, and secret scan
python tests/qa_audit.py
```

## Maintenance Guide

- **Updating Resume:** Replace `assets/Eslam_Mohammed_Public_Resume.pdf` with the latest privacy-safe public PDF (no phone number).
- **Updating Playground Presets / Skill Filters:** Edit `data/portfolio-data.js`.
- **Adding a Project:** Add a new `<article class="project-card">` in `index.html` and optionally create a dedicated case study under `projects/<slug>.html` and add its URL to `sitemap.xml`.
- **Rollback Procedure:** The original pre-redesign snapshot is preserved on branch `main` (`git checkout main`).

## Deployment Architecture & Cost Estimates (Free Tier)

| Component | Recommended Host | Compute / Storage | Cold Start | Monthly Cost | Privacy & Notes |
|---|---|---|---|---|---|
| **Portfolio Frontend (Static HTML/CSS/JS)** | GitHub Pages / Cloudflare Pages / Vercel Hobby | Static CDN (`< 10 MB`, `*.zip` excluded via `.gitignore`) | None (edge cached) | **$0 / month** | Zero backend secrets, zero third-party trackers |
| **Medical X-Ray & NLP Interactive Demos (Future Live Inference)** | Hugging Face Spaces (CPU Basic: 2 vCPU, 16 GB RAM) or Streamlit Community Cloud | CPU inference (`DenseNet121` ~90 MB, `DistilBERT` ~260 MB) | 15–45s after sleep | **$0 / month** | Use only licensed public sample images; do not accept private patient records |
| **Autonomous Perception Video Inference (Future Live Inference)** | Recorded Benchmark Demo on static site + optional Hugging Face Space on sample clip | GPU not required on static site (`av_perception_demo.gif` loads on demand) | None | **$0 / month** | Avoid persistent GPU hosting unless explicitly budgeted; never use Google Colab as a web server |
