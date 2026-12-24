/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Intelligence Laboratory Configuration
   Version: 1.0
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
      "Investigate probability distributions, sampling variability and descriptive statistics through interactive mathematical simulations.",

    icon: "statistics",

    color: "var(--dm-data-blue)",

    status: "available",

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
      "Explore how computational models learn relationships, distinguish categories and generalize from observations.",

    icon: "machine-learning",

    color: "var(--dm-jade)",

    status: "planned",

    concepts: [
      "Classification",
      "Regression",
      "Clustering",
      "Model Evaluation",
    ],
  },

  {
    id: "natural-language-processing",
    index: "03",

    title: "Natural Language Processing",

    subtitle: "The Language Laboratory",

    description:
      "Investigate how computational systems represent, analyze and interpret human language.",

    icon: "language",

    color: "var(--dm-data-purple)",

    status: "planned",

    concepts: [
      "Tokenization",
      "Text Features",
      "Sentiment Analysis",
      "Language Representation",
    ],
  },

  {
    id: "neural-intelligence",
    index: "04",

    title: "Neural Intelligence",

    subtitle: "Inside the Learning Network",

    description:
      "Explore the mathematical foundations of neural networks, activation functions and information propagation.",

    icon: "neural",

    color: "var(--dm-data-coral)",

    status: "planned",

    concepts: [
      "Neural Networks",
      "Activation Functions",
      "Forward Propagation",
      "Optimization",
    ],
  },

  {
    id: "forecasting",
    index: "05",

    title: "Forecasting & Time Series",

    subtitle: "The Mathematics of Tomorrow",

    description:
      "Explore temporal patterns, seasonality, trends, uncertainty and predictive modeling.",

    icon: "forecast",

    color: "var(--accent)",

    status: "planned",

    concepts: [
      "Trend",
      "Seasonality",
      "Forecasting",
      "Error Measurement",
    ],
  },

  {
    id: "experimentation",
    index: "06",

    title: "Experimentation",

    subtitle: "Evidence Before Decisions",

    description:
      "Investigate experimental design, statistical inference, A/B testing and the distinction between association and causality.",

    icon: "experiment",

    color: "var(--dm-data-blue)",

    status: "planned",

    concepts: [
      "A/B Testing",
      "Hypothesis Testing",
      "Confidence Intervals",
      "Experimental Design",
    ],
  },

  {
    id: "data-engineering",
    index: "07",

    title: "Data Engineering & Quality",

    subtitle: "From Raw Data to Intelligence",

    description:
      "Explore how data validation, preparation and transformation influence downstream analytical reliability.",

    icon: "engineering",

    color: "var(--dm-jade)",

    status: "planned",

    concepts: [
      "Data Quality",
      "Missing Values",
      "Transformations",
      "Data Validation",
    ],
  },

  {
    id: "llm-evaluation",
    index: "08",

    title: "LLM Evaluation",

    subtitle: "Beyond the Generated Answer",

    description:
      "Investigate the principles of evaluating language model outputs across multiple dimensions of quality and reliability.",

    icon: "evaluation",

    color: "var(--dm-data-purple)",

    status: "planned",

    concepts: [
      "Rubric Evaluation",
      "Factual Consistency",
      "Relevance",
      "Evaluation Reliability",
    ],
  },

];


/* =========================================================
   LABORATORY PRINCIPLES
   ========================================================= */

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
   END — INTELLIGENCE LABORATORY CONFIGURATION
   ========================================================= */