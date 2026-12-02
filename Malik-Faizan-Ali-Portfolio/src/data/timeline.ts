export interface TimelineEntry {
  title: string;
  organization: string;
  period?: string;
  location?: string;
  duration?: string;
  current?: boolean;
  note?: string;
  bullets?: string[];
  link?: { label: string; href: string };
}

export const experience: TimelineEntry[] = [
  {
    title: "Research Intern — AI & Deep Learning",
    organization: "Institute of Space Technology (IST)",
    location: "Islamabad, Pakistan",
    period: "Sep 2026 – Present",
    current: true,
    bullets: [
      "Engineering multimodal deep learning models and signal-processing pipelines to analyze physiological and complex technical data.",
    ],
  },
  {
    title: "AI & ML Intern",
    organization: "Imperial Byte",
    location: "Lahore, Pakistan",
    period: "Jul 2026 – Sep 2026",
    duration: "3 months",
    bullets: [
      "Developed and fine-tuned machine learning models using Python and PyTorch.",
      "Built data-processing pipelines supporting AI-driven applications.",
    ],
  },
  {
    title: "Software Engineer Intern",
    organization: "DecentraSec",
    location: "NASTP",
    period: "Jul 2026 – Aug 2026",
    duration: "2 months",
    bullets: [
      "Contributed to the frontend development of ScholarMark, a pre-submission research platform that helps researchers and students validate and refine academic work.",
      "Built and refined UI components using React, Next.js, and Tailwind CSS under direct CTO mentorship.",
    ],
  },
  {
    title: "Software Development Intern",
    organization: "Pakistan Ordnance Factories (POF)",
    location: "Wah Cantonment, Punjab, Pakistan",
    period: "Jun 2025 – Aug 2025",
    duration: "6-week internship",
    bullets: [
      "Completed a six-week software development internship.",
      "Built and deployed PlantPlanet, a full-stack nursery e-commerce platform, on Vercel.",
      "Manually deployed a backend API to a DigitalOcean VPS, configuring Nginx, PM2, and firewall rules over SSH.",
      "Strengthened skills in JavaScript, Python, REST APIs, and Git/GitHub.",
    ],
  },
];

export const education: TimelineEntry[] = [
  {
    title: "BS Computer Science",
    organization: "COMSATS University Islamabad, Wah Campus",
    period: "Sep 2023 – Sep 2027",
  },
];

export const certifications: TimelineEntry[] = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    organization: "Oracle",
  },
  {
    title: "Oracle Data Platform 2025 Foundations Associate",
    organization: "Oracle",
    note: "Certification code: 1Z0-1195-25",
  },
  {
    title: "Deloitte Australia Data Analytics Job Simulation",
    organization: "Deloitte",
  },
  {
    title: "AI for Beginners",
    organization: "Certification",
  },
  {
    title: "Discover Data Analytics",
    organization: "Certification",
  },
  {
    title: "End-to-End Analytics using Microsoft Fabric",
    organization: "Certification",
  },
];
