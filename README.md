# Eslam Mohammed Abdullah — AI & Machine Learning Portfolio

Static, zero-framework personal portfolio showcasing applied **Computer Vision**, **Natural Language Processing**, and **Machine Learning** projects, complete with individual case studies, live Streamlit demos, and automated QA checks.

## Project Structure

```text
.
├── index.html                           # Main landing page (Hero, Featured Projects, Experience, Education, Skills, Certifications, About, Contact)
├── style.css                            # Porcelain Light + Deep Slate Dark design system (WCAG 2.2 AA, responsive 320px–2560px)
├── script.js                            # Theme persistence (prefers-color-scheme + localStorage), accessible mobile nav, Hero video controls
├── projects/
│   ├── autonomous-perception.html       # Case Study: Fine-Tuned KITTI 2D YOLOv8n + DeepSORT
│   ├── medical-image-diagnosis.html     # Case Study: DenseNet121 Chest X-Ray Classification + Grad-CAM
│   ├── elevvo-nlp.html                  # Case Study: Elevvo NLP Internship (8 tasks + Live Demo)
│   └── codveda-data-science.html        # Case Study: Codveda Data Science Suite (9 tasks + Live Demo)
├── assets/                              # Optimized WebP images, VP9 WebM Hero clip, Open Graph preview, Public Resume PDF
├── tests/
│   └── qa_audit.py                      # Automated HTML, local link, SEO, accessibility, and secret-scan QA suite
├── .github/workflows/qa.yml             # GitHub Actions CI for QA audit and JS syntax verification
├── favicon.svg                          # Custom SVG favicon
├── robots.txt                           # Search engine crawl rules
├── sitemap.xml                          # XML sitemap
└── 404.html                             # Custom not-found page with GitHub Pages /portfolio/ base paths
```

## Local Setup & QA

No build step is required:

```bash
# Serve locally
python -m http.server 8000

# Run automated QA, link validation, SEO/A11y checks, and secret scan
python tests/qa_audit.py
```

## Deployment & Live Demos

- **Static Frontend:** Deployed via GitHub Pages (`/portfolio/`), zero trackers, zero backend secrets.
- **Interactive Demos:** Live free-tier Streamlit Cloud apps linked for **Elevvo NLP** and **Codveda Data Science**.
