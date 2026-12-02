export interface SkillGroup {
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Programming Languages",
    skills: ["Python", "JavaScript", "TypeScript", "Dart", "SQL", "HTML/CSS"],
  },
  {
    label: "AI & Machine Learning",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Signal Processing",
      "PyTorch",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "SHAP",
      "pandas",
      "NumPy",
    ],
  },
  {
    label: "Generative AI & Computer Vision",
    skills: [
      "Gemini API",
      "OpenCV",
      "docTR (OCR)",
      "sentence-transformers",
      "Embedding-Based Retrieval",
    ],
  },
  {
    label: "MLOps & DevOps",
    skills: [
      "Docker",
      "Kubernetes (Minikube)",
      "MLflow",
      "GitHub Actions (CI/CD)",
      "Evidently AI",
      "Prometheus",
      "Grafana",
      "Nginx",
      "PM2",
    ],
  },
  {
    label: "Application Development & Cloud",
    skills: [
      "FastAPI",
      "Flask",
      "Node.js / Express",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Flutter",
      "PostgreSQL",
      "MongoDB",
      "SQLite",
      "Vercel",
      "DigitalOcean VPS",
      "Oracle Cloud (OCI)",
      "Git",
      "GitHub",
      "Streamlit",
      "Microsoft Fabric",
    ],
  },
];
