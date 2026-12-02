import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "sentinel",
    name: "Sentinel — Multi-Signal Email Spam & Phishing Detection",
    description:
      "A layered, explainable email-threat detection system combining MiniLM semantic embeddings, an autoencoder anomaly score trained only on legitimate email, and structural signals such as SPF/DKIM/DMARC and URL analysis in a LightGBM meta-classifier with SHAP explanations. On held-out external benchmarks, it achieved 92% accuracy / 0.97 AUC on Nazario and 91% / 0.97 on an E-PhishLLM holdout; the baseline generalization gap is documented.",
    stack: [
      "Python",
      "PyTorch",
      "MiniLM",
      "LightGBM",
      "SHAP",
      "Flask",
      "Email Security",
    ],
    status: "completed",
    featured: true,
    githubUrl: "https://github.com/malikfaizanali048-stack/Multi-Signal-Email-Spam-Phishing-and-Detection-System",
   
  },
  {
    slug: "network-intrusion-mlops",
    name: "Network Intrusion Detection with MLOps",
    description:
      "A production-oriented ML lifecycle for intrusion detection using 2M+ cleaned CICIDS2017 flows. Includes FastAPI model serving, Docker and Kubernetes deployment, MLflow model registry with production aliasing, Evidently drift detection, SHAP explainability, and a retraining pipeline with validation gates and human-approved promotion. Unseen-attack detection gaps and adversarial robustness findings are documented.",
    stack: [
      "Python",
      "FastAPI",
      "Docker",
      "Kubernetes",
      "MLflow",
      "Evidently AI",
      "SHAP",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
    ],
    status: "completed",
    featured: true,
    githubUrl: "https://github.com/malikfaizanali048-stack/Smart-Institutional-Management-System",
   
  },
  {
    slug: "plantplanet",
    name: "PlantPlanet — Nursery E-Commerce Platform",
    description:
      "A full-stack e-commerce platform for a local plant nursery, featuring a product catalog, search and filters, cart and checkout with Cash on Delivery and Stripe, garden-services quote booking, and a secured admin panel for managing products, orders, and service requests. Deployed on Vercel.",
    stack: [
      "Next.js 14",
      "TypeScript",
      "MongoDB",
      "NextAuth",
      "Stripe",
      "Tailwind CSS",
      "Vercel",
    ],
    status: "completed",
    featured: true,
    githubUrl: "https://github.com/malikfaizanali048-stack/Smart-Institutional-Management-System",
   
  },
  {
    slug: "chesswala",
    name: "ChessWala — AI-Powered Chess Engine",
    description:
      "An AlphaZero-inspired chess engine combining neural networks and Monte Carlo Tree Search (MCTS) to evaluate positions and make strategic moves. Includes an interactive desktop interface, AI gameplay, and detailed game analysis.",
    stack: ["Python", "PyTorch", "Neural Networks", "Monte Carlo Tree Search", "MCTS"],
    status: "completed",
    featured: true,
    githubUrl: "https://github.com/malikfaizanali048-stack/Smart-Institutional-Management-System",
   
  },
  {
    slug: "smart-institutional-operations",
    name: "Smart Institutional Operations and Information System",
    description:
      "Final-year project for Trends High School, Hassan Abdal: a school-management solution covering authentication and role-based access, attendance, homework, exams and results, fee management, timetables, announcements, and reports through web and mobile apps for administrators, teachers, students, and parents.",
    stack: ["Flutter", "FastAPI", "PostgreSQL"],
    status: "in-progress",
    featured: false,
    githubUrl: "https://github.com/malikfaizanali048-stack/Smart-Institutional-Management-System",
   
  },
];
