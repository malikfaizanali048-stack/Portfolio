export interface SkillGroup {
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Programming Languages",
    skills: ["Python", "JavaScript", "Dart", "SQL", "HTML/CSS"],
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
      "Prometheus",
      "Grafana"
    ],
  },
  {
    label: "Application Development & Cloud",
    skills: [
      "FastAPI",

      "Node.js",
      "React",
      "Next.js",

      "Flutter",
      "PostgreSQL",
      "MongoDB",
      "SQLite",
      "Vercel",

      "Git",
      "GitHub",

    ],
  },
];
