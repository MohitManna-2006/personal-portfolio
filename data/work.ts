export type WorkItem = {
  company: string;
  role: string;
  dates: string;
  surfaceLine: string;
  details: string[];
  technologies: string[];
};

export const workItems: WorkItem[] = [
  {
    company: "Millennium",
    role: "Incoming Software Engineer Intern",
    dates: "Summer 2027",
    surfaceLine: "equities trading technology and applied AI in New York",
    details: [
      "Incoming Summer 2027 Software Engineer Intern in NYC, joining Equities Trading Technology and Applied AI.",
    ],
    technologies: ["equities", "trading tech", "applied AI", "NYC"],
  },
  {
    company: "Tesla",
    role: "Incoming Machine Learning Engineer Intern",
    dates: "Spring 2027",
    surfaceLine: "machine learning for Robotaxi fleet optimization",
    details: [
      "Joining Tesla in Palo Alto, CA, in Spring 2027 to work on machine learning for Robotaxi fleet optimization.",
    ],
    technologies: ["ML", "Robotaxi", "fleet optimization"],
  },
  {
    company: "IBM",
    role: "Software Engineer Intern",
    dates: "May – Aug 2026",
    surfaceLine: "Go tooling that cut environment setup time by 90%",
    details: [
      "Built Go tooling used by 42 engineers across 6 OpenShift namespaces, cutting manual setup time by 90%.",
      "Designed a Linux subprocess scheduler for 30 dependency-ordered setup stages with bounded 4-way concurrency.",
      "Hardened 15 Bash workflows with retries and timeouts, eliminating ~5 manual retry steps per setup.",
    ],
    technologies: ["Go", "OpenShift", "Linux", "Bash", "concurrency", "developer tooling"],
  },
  {
    company: "Mercor",
    role: "AI Engineer",
    dates: "Jan – Apr 2026",
    surfaceLine: "training code models and cutting p95 inference latency by 42%",
    details: [
      "Trained an RLHF pipeline for code language models with Hugging Face on 50K samples, improving pass@1 by 1%.",
      "Optimized AWQ-quantized vLLM inference across eight A100 GPUs, reducing p95 latency by 42%.",
    ],
    technologies: ["RLHF", "Hugging Face", "vLLM"],
  },
  {
    company: "Caterpillar",
    role: "Machine Learning Intern",
    dates: "Aug – Dec 2025",
    surfaceLine: "multi-horizon forecasting across 1M+ supply-chain records",
    details: [
      "Developed a PyTorch multi-horizon forecasting model on 1M+ supply-chain records, improving accuracy by 12%.",
      "Scaled batched inference across 520 SKUs on Docker and Kubernetes, cutting runtime to 2.85 min.",
      "Automated retraining with 4-week shadow validation and metric gates before rollout to 20 Angular dashboards.",
    ],
    technologies: ["PyTorch", "forecasting", "Docker", "Kubernetes", "Angular", "batched inference"],
  },
];
