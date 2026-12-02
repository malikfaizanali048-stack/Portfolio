export interface ResearchEntry {
  title: string;
  type: string;
  summary: string;
  keyResults: string[];
  stack: string[];
  status: string;
  githubUrl?: string;
}

export const research: ResearchEntry[] = [
  {
    title: "Sleep Mamba — Deep Learning Research Reproduction",
    type: "Research Project / Paper Reproduction",
    summary:
      "Reproduction and experimentation based on the SleepMamba research paper, investigating state-space models for automated sleep-stage classification. The work covers physiological signal processing, model training, and performance evaluation on sleep datasets.",
    keyResults: [
      "Reproduced results of approximately 83% accuracy.",
      "Explored state-space model approaches for automated sleep-stage classification.",
      "Worked with physiological sleep signals and model-training and evaluation workflows.",
    ],
    stack: [
      "Python",
      "PyTorch",
      "Deep Learning",
      "State-Space Models",
      "Signal Processing",
      "Sleep Datasets",
    ],
    status: "Research reproduction and experimentation",
  },
];
