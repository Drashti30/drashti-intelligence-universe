/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Intelligence Laboratory Configuration
   Version: 2.0
   ========================================================= */

export type ExperimentStatus =
  | "available"
  | "planned";

export type ExperimentIcon =
  | "statistics"
  | "machine-learning"
  | "language"
  | "neural"
  | "forecast"
  | "experiment"
  | "engineering"
  | "evaluation";

export type LaboratoryExperiment = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  icon: ExperimentIcon;
  color: string;
  status: ExperimentStatus;
  href: string;
  concepts: readonly string[];
};

export const laboratoryExperiments:
  readonly LaboratoryExperiment[] = [

  {
    id: "statistical-intelligence",

    index: "01",

    title: "Statistical Intelligence",

    subtitle: "The Distribution Playground",

    description:
      "Investigate probability distributions, sampling variability and descriptive statistics through reproducible mathematical simulations.",

    icon: "statistics",

    color: "var(--dm-data-blue)",

    status: "available",

    href: "#distribution-playground",

    concepts: [
      "Probability",
      "Distributions",
      "Sampling",
      "Descriptive Statistics",
    ],
  },

  {
    id: "machine-learning",

    index: "02",

    title: "Machine Learning",

    subtitle: "Learning from Patterns",

    description:
      "Train classification algorithms, visualize decision regions and compare performance on held-out observations.",

    icon: "machine-learning",

    color: "var(--dm-jade)",

    status: "available",

    href: "#machine-learning-playground",

    concepts: [
      "Logistic Regression",
      "KNN",
      "Decision Boundaries",
      "Model Evaluation",
    ],
  },

  {
    id: "natural-language-processing",

    index: "03",

    title: "Natural Language Processing",

    subtitle: "The Language Laboratory",

    description:
      "Transform text into structured linguistic features and investigate word frequencies and lexicon-based sentiment.",

    icon: "language",

    color: "var(--dm-data-purple)",

    status: "available",

    href: "#language-playground",

    concepts: [
      "Tokenization",
      "Word Frequencies",
      "Lexical Diversity",
      "Sentiment Analysis",
    ],
  },

  {
    id: "neural-intelligence",

    index: "04",

    title: "Neural Intelligence",

    subtitle: "Inside the Learning Network",

    description:
      "Explore neural activation functions, connection weights, biases and mathematical forward propagation.",

    icon: "neural",

    color: "var(--dm-data-coral)",

    status: "available",

    href: "#neural-playground",

    concepts: [
      "Neural Networks",
      "Activation Functions",
      "Weights and Biases",
      "Forward Propagation",
    ],
  },

  {
    id: "forecasting",

    index: "05",

    title: "Forecasting & Time Series",

    subtitle: "The Mathematics of Tomorrow",

    description:
      "Generate temporal patterns, apply forecasting algorithms and measure their performance on unseen time periods.",

    icon: "forecast",

    color: "var(--accent)",

    status: "available",

    href: "#forecasting-playground",

    concepts: [
      "Trend",
      "Seasonality",
      "Moving Averages",
      "Exponential Smoothing",
    ],
  },

  {
    id: "experimentation",

    index: "06",

    title: "Experimentation",

    subtitle: "Evidence Before Decisions",

    description:
      "Compare conversion rates using statistical hypothesis testing, confidence intervals and practical effect measures.",

    icon: "experiment",

    color: "var(--dm-data-blue)",

    status: "available",

    href: "#experimentation-playground",

    concepts: [
      "A/B Testing",
      "Z-Test",
      "Confidence Intervals",
      "Effect Size",
    ],
  },

  {
    id: "data-engineering",

    index: "07",

    title: "Data Engineering & Quality",

    subtitle: "From Raw Data to Intelligence",

    description:
      "Inspect incomplete and invalid records, apply data transformations and evaluate changes in dataset quality.",

    icon: "engineering",

    color: "var(--dm-jade)",

    status: "available",

    href: "#data-quality-playground",

    concepts: [
      "Data Validation",
      "Deduplication",
      "Missing Values",
      "Data Transformation",
    ],
  },

  {
    id: "llm-evaluation",

    index: "08",

    title: "LLM Evaluation",

    subtitle: "Beyond the Generated Answer",

    description:
      "Compare candidate responses using reference-token overlap and configurable human evaluation rubrics.",

    icon: "evaluation",

    color: "var(--dm-data-purple)",

    status: "available",

    href: "#llm-evaluation-playground",

    concepts: [
      "Reference Comparison",
      "Rubric Evaluation",
      "Human Judgment",
      "Evaluation Reliability",
    ],
  },

];

export const laboratoryPrinciples = [

  {
    title: "Explore",

    description:
      "Change experimental parameters and observe how computational behavior responds.",
  },

  {
    title: "Understand",

    description:
      "Connect mathematical concepts with their practical implications.",
  },

  {
    title: "Evaluate",

    description:
      "Investigate assumptions, limitations and the reliability of observed results.",
  },

] as const;


/* =========================================================
   END — LABORATORY CONFIGURATION V2.0
   ========================================================= */