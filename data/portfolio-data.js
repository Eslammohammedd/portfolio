/* ==========================================================================
   PORTFOLIO DATA LAYER (data/portfolio-data.js)
   Update projects, benchmarks, or playground samples here without touching
   layout CSS or core UI logic.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Eslam Mohammed Abdullah',
    role: 'AI & Machine Learning Engineer',
    university: 'Cairo University, Faculty of Computers and Artificial Intelligence (FCAI)',
    degree: 'B.Sc. in Artificial Intelligence',
    gpa: '3.75 / 4.0',
    graduation: 'Jun 2027 (Expected)',
    location: 'Cairo, Egypt',
    email: 'eng.eslammohammedd@gmail.com',
    github: 'https://github.com/Eslammohammedd',
    linkedin: 'https://www.linkedin.com/in/eslammohammedd/',
    resumePdf: 'assets/Eslam_Mohammed_Public_Resume.pdf'
  },

  skillToCategory: {
    'PyTorch': 'cv',
    'OpenCV': 'cv',
    'YOLOv8': 'cv',
    'DeepSORT': 'cv',
    'Grad-CAM': 'cv',
    'Hugging Face Transformers': 'nlp',
    'DistilBERT & T5': 'nlp',
    'SentenceTransformers': 'nlp',
    'spaCy': 'nlp',
    'TF-IDF / LDA / NMF': 'nlp',
    'Scikit-learn': 'ml',
    'TensorFlow': 'ml',
    'Pipelines & ColumnTransformer': 'ml',
    'Statsmodels (SARIMAX)': 'ml',
    'FastAPI': 'backend',
    'WebSockets': 'backend',
    'Google Gemini API': 'backend',
    'PostgreSQL': 'backend',
    'Redis': 'backend'
  },

  playground: {
    medicalThresholds: [
      { t: 0.20, recall: 99.7, specificity: 68.4, f1: 91.2, note: 'High sensitivity, higher false-positive rate.' },
      { t: 0.35, recall: 99.5, specificity: 78.6, f1: 93.8, note: 'Strong recall with moderate false positives.' },
      { t: 0.48, recall: 99.49, specificity: 83.33, f1: 94.98, note: 'Validation-tuned Youden\'s J threshold (0.4795) on deduplicated split — Acc 93.43%, AUROC 0.9899.' },
      { t: 0.65, recall: 97.4, specificity: 88.9, f1: 95.3, note: 'Higher specificity, slight drop in pneumonia recall.' },
      { t: 0.85, recall: 93.1, specificity: 93.6, f1: 94.1, note: 'Conservative operating point; fewer false alarms but misses more positives.' }
    ],
    nlpSamples: {
      ai_intern: {
        resume: 'Cairo University AI undergraduate (GPA 3.75/4.0). Built DenseNet121 PyTorch chest X-ray prototype (0.9899 AUROC, Grad-CAM, Docker, 20 pytest), YOLOv8 + DeepSORT perception dashboard (72.02 FPS on NVIDIA L4), and FastAPI + Google Gemini + PostgreSQL backend.',
        jd: 'Seeking an AI Engineer Intern skilled in Python, PyTorch, Computer Vision, Deep Learning, FastAPI, Docker, and automated testing (pytest) to build and evaluate ML prototypes.'
      },
      nlp_intern: {
        resume: 'NLP Intern at Elevvo Pathways. Built 8 modular NLP pipelines verified by 31/31 pytest tests: DistilBERT SQuAD QA (74.2% F1), T5-Small summarization (0.317 ROUGE-1), spaCy NER, Linear SVM AG News (88.1% F1), and SentenceTransformers semantic matching.',
        jd: 'Looking for an NLP Engineer Intern experienced with Hugging Face Transformers, DistilBERT, T5, spaCy, Scikit-learn, TF-IDF, text classification, and Python.'
      },
      ds_intern: {
        resume: 'Data Science Intern at Codveda Technologies. Refactored 9 tasks into leak-free Scikit-learn Pipelines (R2 = 0.8921 regression, SARIMAX RMSE 75.63, 5-fold CV LinearSVC 64.25% Macro-F1). Certified in IBM Data Engineering (SQL/ETL) and SRTA-City R.',
        jd: 'Hiring a Data Science Intern proficient in Python, SQL, Pandas, Scikit-learn Pipelines, time-series forecasting (SARIMAX), statistical modeling, and cross-validation.'
      }
    }
  }
};
