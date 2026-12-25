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
        resume: 'Cairo University AI undergraduate (GPA 3.75/4.0, expected 2027). Built DenseNet121 PyTorch chest X-ray prototype (0.9899 AUROC, Grad-CAM, Docker), fine-tuned YOLOv8n + DeepSORT perception dashboard (0.7845 mAP@50 on 952 KITTI test images; 102.61 FPS detection / 39.60 FPS with DeepSORT on L4), and collaborated on a FastAPI + Google Gemini + PostgreSQL backend.',
        jd: 'Seeking an AI Engineer Intern skilled in Python, PyTorch, Computer Vision, Deep Learning, FastAPI, Docker, and automated testing (pytest) to build and evaluate ML prototypes.'
      },
      nlp_intern: {
        resume: 'NLP Intern at Elevvo Pathways. Built 8 modular NLP workflows with automated CI: AG News Linear SVM (88.1% Acc, 88.08% Macro-F1), DistilBERT QA, T5-Small summarization, spaCy NER, and experimental SentenceTransformers vs deployed CPU TF-IDF resume matching.',
        jd: 'Looking for an NLP Engineer Intern experienced with Hugging Face Transformers, DistilBERT, T5, spaCy, Scikit-learn, TF-IDF, text classification, and Python.'
      },
      ds_intern: {
        resume: 'Data Science Intern at Codveda Technologies. Built 9 reproducible workflows using Scikit-learn Pipelines (R2 = 0.8924 housing regression, 96.67% Iris SVM, SARIMAX RMSE 75.63, 8-class LinearSVC 66.50% Macro-F1). Certified in IBM Data Engineering and SRTA-City R.',
        jd: 'Hiring a Data Science Intern proficient in Python, SQL, Pandas, Scikit-learn Pipelines, time-series forecasting (SARIMAX), statistical modeling, and cross-validation.'
      }
    }
  }
};
