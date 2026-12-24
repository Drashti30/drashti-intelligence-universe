/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Project Knowledge Configuration v1.0
   ========================================================= */

export type ProjectCategory =
  | "AI & Research"
  | "Machine Learning"
  | "Data Science"
  | "Engineering"
  | "Analytics";

export type ProjectVisualType =
  | "neural"
  | "forecast"
  | "pipeline"
  | "dashboard";

export type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  context: string;
  color: string;
  visual: ProjectVisualType;
  featured: boolean;
  summary: string;
  problem: string;
  methodology: readonly string[];
  implementation: readonly string[];
  outcomes: readonly string[];
  limitations: readonly string[];
  technologies: readonly string[];
  links?: readonly {
    label: string;
    href: string;
  }[];
};

export const projects: readonly Project[] = [

  /* =====================================================
     01 — MEDEVAL
     ===================================================== */

  {
    id: "medeval",
    index: "01",

    title: "MedEval",

    subtitle:
      "Multidimensional Clinical Language Model Evaluation",

    category: "AI & Research",

    context:
      "Graduate Research Project · University of North Texas",

    color: "var(--dm-data-blue)",

    visual: "neural",

    featured: true,

    summary:
      "Investigating the quality, reliability and clinical relevance of large language model-generated medical summaries.",

    problem:
      "Traditional text-generation metrics alone may not adequately capture factual accuracy, clinical relevance and information preservation in medical summaries.",

    methodology: [
      "Comparative large language model evaluation.",
      "Clinical text summarization.",
      "ROUGE and BLEU evaluation.",
      "Multidimensional clinical assessment.",
      "Manual discrepancy analysis.",
    ],

    implementation: [
      "Worked with a research sample of clinical notes from MIMIC-III.",
      "Led the Mistral-7B evaluation pipeline within a four-member project team.",
      "Compared automated evaluation with manual clinical grounding.",
      "Investigated inconsistencies between evaluation dimensions.",
    ],

    outcomes: [
      "Developed a structured framework for evaluating clinical summaries.",
      "Identified discrepancies between automated scores and manual assessments.",
      "Explored the importance of factual grounding in medical language generation.",
    ],

    limitations: [
      "Evaluation was conducted on a limited research sample.",
      "Results should not be generalized to clinical deployment without further validation.",
      "Academic research project, not presented as a clinically validated medical system.",
    ],

    technologies: [
      "Python",
      "Mistral-7B",
      "GPT",
      "FLAN-T5",
      "Hugging Face",
      "MIMIC-III",
      "ROUGE",
      "BLEU",
      "NLP",
    ],
  },

  /* =====================================================
     02 — RETRIEVAL-AUGMENTED INTELLIGENCE
     ===================================================== */

  {
    id: "retrieval-intelligence",
    index: "02",

    title: "Retrieval-Augmented Intelligence",

    subtitle:
      "RAG, RAFT and Domain-Specific Fine-Tuning",

    category: "AI & Research",

    context:
      "Graduate Research Assistantship · University of North Texas",

    color: "var(--dm-data-purple)",

    visual: "neural",

    featured: true,

    summary:
      "Exploring alternative approaches to adapting language models for specialized knowledge-intensive tasks.",

    problem:
      "General-purpose language models may struggle to produce reliable outputs when specialized domain knowledge is required.",

    methodology: [
      "Retrieval-Augmented Generation.",
      "Retrieval-Augmented Fine-Tuning.",
      "Domain-specific model fine-tuning.",
      "Comparative experimental evaluation.",
      "Scientific literature review.",
    ],

    implementation: [
      "Investigated retrieval-based and fine-tuning-based language model approaches.",
      "Supported experimental workflows using Python and Hugging Face.",
      "Examined differences in model performance across adaptation approaches.",
      "Documented experimental observations and research findings.",
    ],

    outcomes: [
      "Developed practical understanding of language model adaptation.",
      "Compared the strengths and limitations of retrieval and training approaches.",
      "Contributed to experimental research on domain-specific language generation.",
    ],

    limitations: [
      "Experimental findings depend on model selection, datasets and evaluation criteria.",
      "Comparative results should not be interpreted as universal model rankings.",
    ],

    technologies: [
      "Python",
      "Hugging Face",
      "Transformers",
      "RAG",
      "RAFT",
      "Fine-Tuning",
      "BigQuery",
    ],
  },

  /* =====================================================
     03 — IMDB SENTIMENT INTELLIGENCE
     ===================================================== */

  {
    id: "sentiment-intelligence",
    index: "03",

    title: "Sentiment Intelligence",

    subtitle:
      "IMDb Movie Review Sentiment Classification",

    category: "Machine Learning",

    context:
      "Applied Natural Language Processing Project",

    color: "var(--dm-data-green)",

    visual: "neural",

    featured: true,

    summary:
      "Developing an interactive sentiment analysis application that transforms unstructured movie reviews into interpretable predictions.",

    problem:
      "Large volumes of unstructured text make manual identification of sentiment inefficient.",

    methodology: [
      "Natural language preprocessing.",
      "TF-IDF feature extraction.",
      "Logistic regression classification.",
      "Prediction confidence interpretation.",
      "Threshold-based neutral classification.",
    ],

    implementation: [
      "Prepared and transformed textual review data.",
      "Developed a supervised sentiment classification pipeline.",
      "Applied a neutral confidence threshold to the binary classifier.",
      "Built an interactive prediction interface using Gradio.",
    ],

    outcomes: [
      "Created an interactive natural language processing application.",
      "Combined text preprocessing, feature extraction and model inference.",
      "Demonstrated sentiment prediction through a user-facing interface.",
    ],

    limitations: [
      "The underlying model is a binary sentiment classifier.",
      "Neutral predictions are derived from confidence thresholds rather than a separately trained neutral class.",
      "Sarcasm and unfamiliar language may affect prediction reliability.",
    ],

    technologies: [
      "Python",
      "NLTK",
      "Scikit-learn",
      "TF-IDF",
      "Logistic Regression",
      "Gradio",
      "Hugging Face",
    ],
  },

  /* =====================================================
     04 — FINANCIAL MARKET INTELLIGENCE
     ===================================================== */

  {
    id: "financial-intelligence",
    index: "04",

    title: "Financial Market Intelligence",

    subtitle:
      "Time-Series Analysis and Predictive Analytics",

    category: "Data Science",

    context:
      "Applied Data Science Project",

    color: "var(--dm-champagne)",

    visual: "forecast",

    featured: false,

    summary:
      "Exploring historical financial market behavior through time-series analysis, forecasting and analytical visualization.",

    problem:
      "Financial datasets contain complex temporal patterns, variability and uncertainty that require systematic analysis.",

    methodology: [
      "Exploratory data analysis.",
      "Time-series analysis.",
      "Trend identification.",
      "Predictive modeling.",
      "Analytical visualization.",
    ],

    implementation: [
      "Prepared historical financial datasets for analysis.",
      "Investigated temporal patterns and market behavior.",
      "Explored forecasting methodologies.",
      "Presented findings using analytical visualizations.",
    ],

    outcomes: [
      "Developed a structured financial analytics workflow.",
      "Explored relationships between historical observations and forecast behavior.",
      "Communicated analytical findings through visual reporting.",
    ],

    limitations: [
      "Historical patterns do not guarantee future market behavior.",
      "The project is intended for analytical exploration rather than investment recommendations.",
    ],

    technologies: [
      "Python",
      "SQL",
      "Pandas",
      "Time-Series Analysis",
      "Tableau",
    ],
  },

  /* =====================================================
     05 — ENTERPRISE DATA ARCHITECTURE
     ===================================================== */

  {
    id: "enterprise-data-architecture",
    index: "05",

    title: "Enterprise Data Architecture",

    subtitle:
      "Relational Database and Data Warehouse Design",

    category: "Engineering",

    context:
      "Graduate Data Engineering Project",

    color: "var(--dm-data-coral)",

    visual: "pipeline",

    featured: false,

    summary:
      "Designing structured data foundations to support reliable information management and analytical workloads.",

    problem:
      "Disconnected and inconsistently structured data can reduce reporting reliability and analytical efficiency.",

    methodology: [
      "Relational data modeling.",
      "Database normalization.",
      "Dimensional modeling.",
      "Data warehousing.",
      "SQL-based analytical querying.",
    ],

    implementation: [
      "Designed relational database structures.",
      "Defined relationships between data entities.",
      "Developed dimensional warehouse structures.",
      "Explored analytical queries across historical datasets.",
    ],

    outcomes: [
      "Created a structured database and warehouse design.",
      "Connected transactional information with analytical requirements.",
      "Demonstrated database modeling and SQL capabilities.",
    ],

    limitations: [
      "Academic implementation rather than a publicly benchmarked production-scale system.",
    ],

    technologies: [
      "SQL",
      "Relational Databases",
      "Data Modeling",
      "Data Warehousing",
      "ETL Concepts",
    ],
  },

  /* =====================================================
     06 — OBESITY AND HEALTH ANALYTICS
     ===================================================== */

  {
    id: "health-analytics",
    index: "06",

    title: "Obesity & Health Analytics",

    subtitle:
      "Exploratory Healthcare Data Visualization",

    category: "Analytics",

    context:
      "Graduate Data Analytics Project",

    color: "var(--dm-jade)",

    visual: "dashboard",

    featured: false,

    summary:
      "Exploring relationships between lifestyle characteristics and obesity categories through statistical and visual analysis.",

    problem:
      "Health-related datasets contain interconnected behavioral and demographic variables that benefit from exploratory analysis.",

    methodology: [
      "Exploratory data analysis.",
      "Descriptive statistics.",
      "Multivariate visualization.",
      "Comparative category analysis.",
      "Data storytelling.",
    ],

    implementation: [
      "Analyzed a dataset containing 2,111 records.",
      "Investigated lifestyle and demographic variables.",
      "Created Tableau-based visualizations.",
      "Explored relationships across obesity categories.",
    ],

    outcomes: [
      "Developed an interactive visual analytical narrative.",
      "Explored patterns across lifestyle and health-related characteristics.",
      "Communicated observations using data visualization.",
    ],

    limitations: [
      "The dataset includes synthetically generated observations.",
      "Observed relationships do not establish causation.",
      "This project is not a medical diagnostic tool.",
    ],

    technologies: [
      "Tableau",
      "Exploratory Data Analysis",
      "Statistics",
      "Healthcare Analytics",
      "Data Visualization",
    ],
  },

  /* =====================================================
     07 — MANUFACTURING INTELLIGENCE
     ===================================================== */

  {
    id: "manufacturing-intelligence",
    index: "07",

    title: "Manufacturing Intelligence",

    subtitle:
      "Enterprise KPI and Business Intelligence Systems",

    category: "Analytics",

    context:
      "Professional Business Intelligence Experience",

    color: "var(--accent)",

    visual: "dashboard",

    featured: false,

    summary:
      "Supporting operational decision-making through manufacturing KPI frameworks, analytical dashboards and structured reporting.",

    problem:
      "Operational teams need consistent analytical views of performance indicators to identify trends and support decisions.",

    methodology: [
      "Business requirement analysis.",
      "KPI development.",
      "Dashboard engineering.",
      "Data integration.",
      "Operational performance analysis.",
    ],

    implementation: [
      "Supported manufacturing-oriented analytical dashboards.",
      "Worked with Tableau and Tableau Server reporting workflows.",
      "Connected analytical requirements with structured data sources.",
      "Translated stakeholder requirements into reporting capabilities.",
    ],

    outcomes: [
      "Supported enterprise business intelligence reporting.",
      "Contributed to improved visibility into operational indicators.",
      "Connected technical analytics with business requirements.",
    ],

    limitations: [
      "Client-specific data and proprietary dashboard details are excluded.",
      "Public illustrations are conceptual and do not expose confidential information.",
    ],

    technologies: [
      "Tableau",
      "Tableau Server",
      "SQL Server",
      "Business Intelligence",
      "KPI Development",
    ],
  },
];

/* =========================================================
   PROJECT FILTER CONFIGURATION
   ========================================================= */

export const projectFilters = [
  "All",
  "AI & Research",
  "Machine Learning",
  "Data Science",
  "Engineering",
  "Analytics",
] as const;

export type ProjectFilter =
  (typeof projectFilters)[number];