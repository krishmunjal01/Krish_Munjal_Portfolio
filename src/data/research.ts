export type ResearchMetric = {
  value: string;
  label: string;
};

export const ACIT_PAPER = {
  status: "Presented · Publication Pending",
  title:
    "An Ensemble Machine Learning Approach for Sleep Apnea Detection Using High-Dimensional Physiological Signal Analysis",
  venue: "27th International Arab Conference on Information Technology (ACIT 2026)",
  date: "Dec 8-10, 2026 · Virtual Presentation",
  summary:
    "Analyzed 2,660 ECG-derived samples from the PhysioNet Apnea-ECG database, reducing 2,500 features to 414 components via PCA while retaining 95% variance. Built an SVM-XGBoost soft-voting ensemble in collaboration with co-authors from Chandigarh University, Zarqa University, and Qassim University.",
  metrics: [
    { value: "95.67%", label: "Segment-level test acc." },
    { value: "96.95%", label: "Mean 5-fold CV acc." },
    { value: "≈0.97", label: "ROC-AUC" },
    { value: "2,500 → 414", label: "PCA features (95% var.)" },
  ] satisfies ResearchMetric[],
  note: "Publication and patient-wise validation pending; not clinically validated.",
};

export const PUBLISHED_PATENT = {
  status: "Published Application · Examination Pending",
  title:
    "IoT and Drone-Based Intelligent Real-Time Disaster Detection and Automated Rescue Assistance System",
  role: "First-listed inventor (co-inventor)",
  summary:
    "An integrated IoT and drone-based system designed for real-time disaster detection and rescue assistance, combining environmental sensing, aerial monitoring, and centralized situational awareness. A hardware prototype is currently in development.",
  note: "Patent application is published with examination pending; not yet granted.",
};

export type OngoingItem = {
  title: string;
  detail: string;
  status: string;
};

export const ONGOING_RESEARCH: OngoingItem[] = [
  {
    title: "Smart Mining Helmet",
    detail: "Integrated safety monitoring and sustainable energy harvesting (co-inventor).",
    status: "Invention disclosure submitted Dec 23, 2026",
  },
  {
    title: "Smart Intrapartum Monitoring Belt",
    detail: "Faculty-guided wearable healthcare monitoring research.",
    status: "In progress",
  },
  {
    title: "Satellite Trajectory Prediction",
    detail: "Orbital conjunction assessment and space debris avoidance in Low Earth Orbit.",
    status: "Early research",
  },
];
