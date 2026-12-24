import { medevalEvidence, healthAnalyticsEvidence } from "@/config/scientific-evidence";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Project Knowledge Configuration
   Version: 2.0

   Project Evidence & Technical Portfolio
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

export type ProjectMetric = {
  value: string;
  label: string;
  context: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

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
  image?: ProjectImage;
  metrics?: readonly ProjectMetric[];
  links?: readonly ProjectLink[];
};

/* =========================================================
   PROJECT COLLECTION
   ========================================================= */

const baseProjects: readonly Project[] = [

  /* =======================================================
     01 — MEDEVAL
     ======================================================= */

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
      "Investigating the quality, factual consistency, reliability and clinical relevance of large language model-generated medical summaries through multidimensional evaluation.",

    problem:
      "Traditional text-generation metrics may not adequately capture clinical correctness, factual grounding and information preservation in medical summaries. A structured evaluation methodology is required to investigate these limitations.",

    image: {
      src: "/images/projects/medeval.png",

      alt:
        "MedEval project visual representation",

      caption:
        "Project artwork from the original portfolio.",
    },

    metrics: [
      {
        value: "20",

        label: "Clinical records",

        context:
          "Research sample drawn from MIMIC-III clinical documentation.",
      },

      {
        value: "4",

        label: "Team members",

        context:
          "Collaborative graduate research project.",
      },
    ],

    methodology: [
      "Comparative large language model evaluation.",

      "Clinical text summarization and information extraction.",

      "ROUGE and BLEU-based quantitative evaluation.",

      "G-Eval-inspired multidimensional assessment.",

      "Factual grounding and clinical relevance analysis.",

      "Manual discrepancy investigation.",

      "Qualitative and quantitative evaluation.",
    ],

    implementation: [
      "Worked with a research sample of 20 clinical records from MIMIC-III.",

      "Led the Mistral-7B evaluation pipeline within a four-member project team.",

      "Investigated generated summaries using conventional and multidimensional evaluation criteria.",

      "Compared automated evaluation outputs with manual assessments.",

      "Investigated inconsistencies in factual grounding and clinical information preservation.",

      "Contributed to experimental documentation and collaborative manuscript development.",
    ],

    outcomes: [
      "Developed a structured framework for investigating clinical summary quality.",

      "Identified discrepancies between automated evaluation scores and manual assessments.",

      "Explored the limitations of text similarity metrics in clinical contexts.",

      "Demonstrated the importance of multidimensional evaluation in domain-specific language generation.",
    ],

    limitations: [
      "The experimental evaluation used a limited research sample.",

      "Results are dependent on the chosen models, datasets and evaluation criteria.",

      "The research does not establish clinical deployment readiness.",

      "Restricted clinical records are not included in the public portfolio.",

      "No peer-reviewed publication status is claimed.",
    ],

    technologies: [
      "Python",
      "Mistral-7B",
      "GPT-3.5",
      "GPT-4",
      "FLAN-T5-XL",
      "Hugging Face",
      "MIMIC-III",
      "ROUGE",
      "BLEU",
      "Clinical NLP",
      "LLM Evaluation",
      "G-Eval",
    ],

    links: [
      {
        label: "View GitHub repository",

        href: "https://github.com/Drashti30/Med-Eval",
      },
    ],
  },


  /* =======================================================
     02 — RETRIEVAL-AUGMENTED INTELLIGENCE
     ======================================================= */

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
      "Exploring alternative strategies for integrating specialized knowledge into large language models through retrieval augmentation, fine-tuning and experimental evaluation.",

    problem:
      "General-purpose language models may struggle with specialized knowledge-intensive tasks. Different knowledge integration strategies introduce trade-offs involving retrieval quality, training requirements and factual reliability.",

    methodology: [
      "Retrieval-Augmented Generation.",

      "Retrieval-Augmented Fine-Tuning.",

      "Conventional model fine-tuning.",

      "Domain-specific knowledge adaptation.",

      "Comparative experimental evaluation.",

      "Scientific literature investigation.",
    ],

    implementation: [
      "Investigated retrieval-based and training-based language model adaptation approaches.",

      "Supported experimental workflows using Python and Hugging Face.",

      "Explored domain-specific knowledge integration.",

      "Examined differences in model behavior across adaptation strategies.",

      "Investigated retrieval quality and factual grounding considerations.",

      "Documented experimental observations and methodological limitations.",
    ],

    outcomes: [
      "Developed practical understanding of retrieval and training-based model adaptation.",

      "Investigated strengths and limitations of alternative knowledge integration strategies.",

      "Contributed to graduate research involving specialized language model applications.",

      "Established methodological foundations for further knowledge-grounded AI research.",
    ],

    limitations: [
      "Experimental findings depend on dataset composition, model selection and evaluation criteria.",

      "No universally superior adaptation strategy is claimed.",

      "Complete comparative benchmark results require supporting documentation.",

      "Research source code is not distributed through a public GitHub repository.",
    ],

    technologies: [
      "Python",
      "Hugging Face",
      "Transformers",
      "RAG",
      "RAFT",
      "Fine-Tuning",
      "BigQuery",
      "Large Language Models",
      "Knowledge Retrieval",
      "Model Evaluation",
    ],
  },


  /* =======================================================
     03 — IMDB SENTIMENT INTELLIGENCE
     ======================================================= */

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
      "Developing an interactive natural language processing application that transforms unstructured movie reviews into interpretable sentiment predictions using statistical learning and confidence-based classification.",

    problem:
      "Large volumes of unstructured textual information make manual sentiment identification inefficient. An automated classification pipeline can help organize text according to predicted sentiment.",

    image: {
      src:
        "/images/projects/sentiment-intelligence.png",

      alt:
        "IMDb sentiment intelligence project visual",

      caption:
        "Project artwork from the original portfolio.",
    },

    metrics: [
      {
        value: "50K",

        label: "IMDb dataset reviews",

        context:
          "Dataset size associated with the sentiment classification project.",
      },

      {
        value: "1,000+",

        label: "Predictions",

        context:
          "Reported application prediction activity.",
      },

      {
        value: "3",

        label: "Output categories",

        context:
          "Positive, negative and confidence-based neutral predictions.",
      },
    ],

    methodology: [
      "Natural language preprocessing.",

      "Text cleaning and normalization.",

      "TF-IDF feature extraction.",

      "Logistic regression classification.",

      "Prediction probability interpretation.",

      "Confidence-threshold-based neutral classification.",
    ],

    implementation: [
      "Worked with IMDb movie review data for supervised sentiment classification.",

      "Developed text preprocessing workflows using Python and NLTK.",

      "Transformed textual information into numerical TF-IDF representations.",

      "Implemented a logistic regression sentiment classifier.",

      "Introduced confidence thresholds to support neutral output classification.",

      "Developed an interactive prediction interface using Gradio.",

      "Used Hugging Face for application hosting and demonstration.",
    ],

    outcomes: [
      "Created a user-facing sentiment analysis application.",

      "Integrated preprocessing, feature engineering and model inference.",

      "Supported positive, negative and threshold-based neutral predictions.",

      "Demonstrated practical application of natural language processing and supervised learning.",

      "Recorded more than 1,000 reported predictions.",
    ],

    limitations: [
      "The underlying supervised model is a binary classifier.",

      "Neutral output is derived from prediction confidence rather than a separately trained neutral class.",

      "Sarcasm, irony and out-of-domain language can reduce prediction reliability.",

      "Prediction probabilities should not be interpreted as independently calibrated certainty.",
    ],

    technologies: [
      "Python",
      "NLTK",
      "Pandas",
      "Scikit-learn",
      "TF-IDF",
      "Logistic Regression",
      "Natural Language Processing",
      "Gradio",
      "Hugging Face",
    ],

    links: [
      {
        label: "View GitHub repository",

        href:
          "https://github.com/Drashti30/imdb-sentiment-analyzer",
      },
    ],
  },


  /* =======================================================
     04 — FINANCIAL MARKET INTELLIGENCE
     ======================================================= */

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
      "Investigating historical financial market behavior through exploratory data analysis, time-series methodologies, predictive modeling and analytical visualization.",

    problem:
      "Financial datasets contain complex temporal relationships, volatility and uncertainty. Structured analytical methods can help investigate historical patterns and understand forecasting limitations.",

    image: {
      src:
        "/images/projects/financial-intelligence.png",

      alt:
        "Financial analytics project visual",

      caption:
        "Project artwork from the original portfolio.",
    },

    methodology: [
      "Exploratory data analysis.",

      "Historical financial data investigation.",

      "Time-series analysis.",

      "Trend and variability identification.",

      "Predictive modeling.",

      "Analytical visualization.",
    ],

    implementation: [
      "Prepared historical financial datasets for analytical investigation.",

      "Applied Python and SQL to structured data preparation.",

      "Investigated temporal patterns and historical market behavior.",

      "Explored forecasting and predictive modeling methodologies.",

      "Used analytical visualizations to communicate observations.",

      "Developed a structured approach to financial data analysis.",
    ],

    outcomes: [
      "Created a financial analytics workflow integrating data preparation and exploratory analysis.",

      "Investigated relationships between historical observations and forecasting behavior.",

      "Communicated financial data patterns through analytical visualization.",

      "Demonstrated applied time-series and predictive analytics capabilities.",
    ],

    limitations: [
      "Historical observations do not guarantee future market behavior.",

      "Financial markets are influenced by unpredictable external factors.",

      "No guaranteed financial returns or investment performance are claimed.",

      "This project is intended for analytical exploration rather than investment advice.",
    ],

    technologies: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Time-Series Analysis",
      "Predictive Analytics",
      "Statistics",
      "Tableau",
    ],

    links: [
      {
        label: "View GitHub repository",

        href: "https://github.com/Drashti30/FinanceApp",
      },
    ],
  },


  /* =======================================================
     05 — ENTERPRISE DATA ARCHITECTURE
     ======================================================= */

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
      "Designing structured relational and dimensional data foundations to support reliable information management, analytical querying and business intelligence workflows.",

    problem:
      "Disconnected, duplicated and inconsistently structured data can compromise analytical reliability. Well-designed data architectures enable consistent storage, retrieval and reporting.",

    methodology: [
      "Relational database modeling.",

      "Entity relationship design.",

      "Database normalization.",

      "Dimensional data modeling.",

      "Data warehousing.",

      "SQL-based analytical querying.",
    ],

    implementation: [
      "Designed relational database structures based on business information requirements.",

      "Established relationships between entities and data attributes.",

      "Applied database normalization principles.",

      "Developed dimensional data warehouse structures.",

      "Explored relationships between transactional and analytical datasets.",

      "Investigated historical data through structured SQL queries.",
    ],

    outcomes: [
      "Developed a structured relational database and data warehouse design.",

      "Connected transactional information with analytical reporting requirements.",

      "Demonstrated database modeling, dimensional design and SQL capabilities.",

      "Established architectural foundations for business intelligence workloads.",
    ],

    limitations: [
      "Academic implementation rather than a benchmarked production-scale system.",

      "Performance and scalability depend on deployment architecture and workload characteristics.",

      "Project source code is not distributed through a public GitHub repository.",
    ],

    technologies: [
      "SQL",
      "Relational Databases",
      "Entity Relationship Modeling",
      "Database Normalization",
      "Dimensional Modeling",
      "Data Warehousing",
      "ETL Concepts",
      "Data Engineering",
    ],
  },


  /* =======================================================
     06 — OBESITY & HEALTH ANALYTICS
     ======================================================= */

  {
    id: "health-analytics",

    index: "06",

    title: "Obesity & Health Analytics",

    subtitle:
      "Lifestyle Determinants and Healthcare Data Visualization",

    category: "Analytics",

    context:
      "Graduate Data Analytics Project",

    color: "var(--dm-jade)",

    visual: "dashboard",

    featured: false,

    summary:
      "Exploring relationships between demographic characteristics, lifestyle behaviors and obesity categories through statistical investigation, exploratory data analysis and visual storytelling.",

    problem:
      "Health-related datasets contain interconnected behavioral and demographic variables. Exploratory analysis can help identify patterns that may warrant further scientific investigation.",

    image: {
      src: "/images/projects/health-analytics.png",

      alt:
        "Obesity and lifestyle analytics project visual",

      caption:
        "Project artwork from the original portfolio.",
    },

    metrics: [
      {
        value: "2,111",

        label: "Dataset records",

        context:
          "Dataset containing lifestyle and demographic observations, including synthetic data.",
      },
    ],

    methodology: [
      "Exploratory data analysis.",

      "Data preprocessing and feature investigation.",

      "Descriptive statistical analysis.",

      "Multivariate visualization.",

      "Comparative category analysis.",

      "Analytical storytelling.",
    ],

    implementation: [
      "Analyzed a dataset containing 2,111 records.",

      "Investigated lifestyle, demographic and health-related variables.",

      "Explored relationships between characteristics and obesity categories.",

      "Applied Python-based data preparation and exploratory analysis.",

      "Created Tableau-based analytical visualizations.",

      "Developed a structured narrative connecting analytical observations with healthcare-related questions.",
    ],

    outcomes: [
      "Created an analytical workflow for exploring lifestyle determinants.",

      "Investigated patterns across demographic and behavioral characteristics.",

      "Communicated observations through interactive analytical visualization.",

      "Demonstrated healthcare analytics, statistical reasoning and data storytelling capabilities.",
    ],

    limitations: [
      "The dataset contains synthetically generated observations.",

      "Observed associations do not establish causation.",

      "Results are dependent on dataset composition and methodology.",

      "This project is not a diagnostic or medical recommendation system.",
    ],

    technologies: [
      "Python",
      "Pandas",
      "Tableau",
      "Exploratory Data Analysis",
      "Descriptive Statistics",
      "Feature Engineering",
      "Healthcare Analytics",
      "Data Visualization",
    ],

    links: [
      {
        label: "View GitHub repository",

        href:
          "https://github.com/Drashti30/Lifestyle-Determinants-of-Obesity-A-Detailed-Analysis-Using-Synthetic-Data",
      },
    ],
  },


  /* =======================================================
     07 — MANUFACTURING INTELLIGENCE
     ======================================================= */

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
      "Supporting operational decision-making through manufacturing-oriented KPI frameworks, business intelligence dashboards, analytical reporting and stakeholder collaboration.",

    problem:
      "Manufacturing organizations require consistent visibility into operational performance indicators to identify patterns, investigate inefficiencies and support business decisions.",

    methodology: [
      "Business requirement analysis.",

      "KPI framework development.",

      "Operational performance analysis.",

      "Dashboard engineering.",

      "Structured data integration.",

      "Stakeholder requirement translation.",
    ],

    implementation: [
      "Supported manufacturing-oriented business intelligence activities.",

      "Contributed to analytical dashboard development for manufacturing stakeholders.",

      "Worked with Tableau and Tableau Server reporting workflows.",

      "Connected analytical requirements with structured SQL Server data sources.",

      "Translated business requirements into performance monitoring capabilities.",

      "Supported reporting reliability and analytical interpretation.",
    ],

    outcomes: [
      "Contributed to enterprise business intelligence reporting.",

      "Supported improved visibility into operational performance indicators.",

      "Connected manufacturing business requirements with analytical workflows.",

      "Demonstrated professional dashboard development, KPI design and stakeholder collaboration.",
    ],

    limitations: [
      "Client-specific datasets are excluded.",

      "Proprietary dashboard screenshots and confidential business information are not published.",

      "Public visualizations are conceptual representations.",

      "Professional implementation is not distributed through a public GitHub repository.",
    ],

    technologies: [
      "Tableau",
      "Tableau Server",
      "Microsoft SQL Server",
      "Business Intelligence",
      "KPI Development",
      "Manufacturing Analytics",
      "Operational Reporting",
      "Stakeholder Management",
    ],
  },
];


/* =========================================================
   PROJECT FILTER CONFIGURATION
   ========================================================= */


/* =========================================================
   SOURCE-GROUNDED PROJECT EVIDENCE
   ========================================================= */

export const projects: readonly Project[] =
  baseProjects.map((project): Project => {

    switch (project.id) {

      case "medeval":

        return {

          ...project,

          subtitle: medevalEvidence.subtitle,

          summary: medevalEvidence.summary,

          problem: medevalEvidence.problem,

          metrics: medevalEvidence.metrics,

          methodology: medevalEvidence.methodology,

          implementation: medevalEvidence.implementation,

          outcomes: medevalEvidence.findings,

          limitations: medevalEvidence.limitations,

          technologies: medevalEvidence.technologies,

        };

      case "health-analytics":

        return {

          ...project,

          subtitle: healthAnalyticsEvidence.subtitle,

          summary: healthAnalyticsEvidence.summary,

          problem: healthAnalyticsEvidence.problem,

          metrics: healthAnalyticsEvidence.metrics,

          methodology: healthAnalyticsEvidence.methodology,

          implementation: healthAnalyticsEvidence.implementation,

          outcomes: healthAnalyticsEvidence.findings,

          limitations: healthAnalyticsEvidence.limitations,

          technologies: healthAnalyticsEvidence.technologies,

        };

      default:

        return project;

    }

  });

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


/* =========================================================
   END — PROJECT KNOWLEDGE CONFIGURATION V2.0
   ========================================================= */