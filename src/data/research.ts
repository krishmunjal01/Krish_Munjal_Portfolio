export type ResearchHighlight = {
  lead: string;
  text: string;
};

export const ACIT_PAPER = {
  eyebrow: "Conference Paper · ACIT 2026",
  headerRight: "Presented Dec 2026",
  title:
    "An Ensemble Machine Learning Approach for Sleep Apnea Detection Using High-Dimensional Physiological Signal Analysis",
  venue: "27th International Arab Conference on Information Technology (ACIT 2026)",
  date: "Dec 8-10, 2026 · Virtual Presentation",
  summary:
    "Evaluated 2,660 ECG-derived physiological recordings from the PhysioNet Apnea-ECG dataset to study sleep apnea detection across high-dimensional signal features under 5-fold cross-validation.",
  highlights: [
    {
      lead: "95.67% test accuracy",
      text: "and 96.95% mean 5-fold CV (≈0.97 ROC-AUC) across PhysioNet segments",
    },
    {
      lead: "PCA reduction (2,500 → 414)",
      text: "retaining 95% variance from high-dimensional physiological features",
    },
    {
      lead: "SVM-XGBoost ensemble",
      text: "combining soft-voting probability outputs for robust apnea classification",
    },
  ] satisfies ResearchHighlight[],
};

export const PUBLISHED_PATENT = {
  eyebrow: "Published Patent",
  title:
    "IoT and Drone-Based Intelligent Real-Time Disaster Detection and Automated Rescue Assistance System",
  role: "First-listed inventor (co-inventor) · Hardware prototype in development",
  summary:
    "An integrated IoT, AI, and autonomous UAV platform built to shorten emergency response times across floods, earthquakes, fires, landslides, and industrial hazards while keeping rescue teams out of blind danger.",
  highlights: [
    {
      lead: "Multi-sensor IoT layer",
      text: "continuously monitoring temperature, gas, humidity, vibration, and water levels",
    },
    {
      lead: "AI severity & autonomous UAV dispatch",
      text: "to map high-risk zones and locate stranded victims from the air",
    },
    {
      lead: "Centralized rescue console",
      text: "streaming live alerts, aerial imagery, sensor readings, and GPS coordinates",
    },
  ] satisfies ResearchHighlight[],
};
