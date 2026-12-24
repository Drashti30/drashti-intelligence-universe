import {
  medevalEvidence,
  healthAnalyticsEvidence,
} from "@/config/scientific-evidence";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Project Knowledge Configuration
   Version: 3.0

   Scientific Evidence
   Technical Implementations
   Applied Analytics
   Business Intelligence
   Strategic Decision Frameworks

   Understand. Analyze. Activate.
   ========================================================= */


/* =========================================================
   01 — PROJECT TYPE DEFINITIONS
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
   02 — PROJECT KNOWLEDGE COLLECTION

   01 — MedEval
   02 — Retrieval-Augmented Intelligence
   03 — Sentiment Intelligence
   04 — Financial Market Intelligence
   05 — Enterprise Data Architecture
   06 — Obesity & Health Analytics
   07 — Manufacturing Intelligence
   08 — Dynamic Pricing Framework
   ========================================================= */

export const projects: readonly Project[] = [


  /* =======================================================
     PROJECT 01 — MEDEVAL

     Source-grounded academic research.
     Scientific evidence centralized in:
     src/config/scientific-evidence.ts
     ======================================================= */

  {

    id: "medeval",

    index: "01",

    title: "MedEval",

    subtitle: medevalEvidence.subtitle,

    category: "AI & Research",

    context:
      "Graduate Research Project · University of North Texas",

    color: "var(--dm-data-blue)",

    visual: "neural",

    featured: true,

    summary: medevalEvidence.summary,

    problem: medevalEvidence.problem,


    /* Original project evidence */

    image: {

      src: "/images/projects/medeval.png",

      alt:
        "Conceptual representation of the MedEval clinical language model evaluation project",

      caption:
        "Project artwork from the original portfolio.",

    },


    /* Verified experimental context */

    metrics: medevalEvidence.metrics,


    /* Scientific methodology */

    methodology: medevalEvidence.methodology,


    /* Experimental implementation */

    implementation: medevalEvidence.implementation,


    /* Documented scientific observations */

    outcomes: medevalEvidence.findings,


    /* Research limitations */

    limitations: medevalEvidence.limitations,


    /* Technical ecosystem */

    technologies: medevalEvidence.technologies,


    /* Supporting repository */

    links: [

      {

        label: "View GitHub repository",

        href:
          "https://github.com/Drashti30/Med-Eval",

      },

    ],

  },


  /* =======================================================
     PROJECT 02 — RETRIEVAL-AUGMENTED INTELLIGENCE

     Graduate research assistantship.
     Separate from the MedEval experimental implementation.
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

      "Retrieval-Augmented Generation (RAG).",

      "Retrieval-Augmented Fine-Tuning (RAFT).",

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

      "Developed practical understanding of retrieval-based and training-based model adaptation.",

      "Investigated strengths and limitations of alternative knowledge integration strategies.",

      "Contributed to graduate research involving specialized language model applications.",

      "Established methodological foundations for further knowledge-grounded AI research.",

    ],


    limitations: [

      "Experimental findings depend on dataset composition, model selection and evaluation criteria.",

      "No universally superior adaptation strategy is claimed.",

      "Complete comparative benchmark results require supporting experimental documentation.",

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
     PROJECT 03 — SENTIMENT INTELLIGENCE

     IMDb movie review sentiment classification.
     Applied natural language processing.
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
      "An interactive natural language processing application that transforms unstructured movie reviews into interpretable sentiment predictions using statistical learning and confidence-based classification.",

    problem:
      "Large volumes of unstructured textual information make manual sentiment identification inefficient. An automated classification pipeline can help organize textual information according to predicted sentiment.",


    image: {

      src:
        "/images/projects/sentiment-intelligence.png",

      alt:
        "IMDb sentiment intelligence project illustration",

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
          "Reported historical application prediction activity.",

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
     PROJECT 04 — FINANCIAL MARKET INTELLIGENCE

     Financial analytics and time-series investigation.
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
        "Conceptual representation of financial market analytics and time-series patterns",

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

        href:
          "https://github.com/Drashti30/FinanceApp",

      },

    ],

  },


  /* =======================================================
     PROJECT 05 — ENTERPRISE DATA ARCHITECTURE

     Relational database systems.
     Dimensional modeling and analytical foundations.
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
     PROJECT 06 — OBESITY & HEALTH ANALYTICS

     Source-grounded academic investigation.
     Original research report:
     Lifestyle Determinants of Obesity:
     A Detailed Analysis Using Synthetic Data.

     Scientific evidence centralized in:
     src/config/scientific-evidence.ts
     ======================================================= */

  {

    id: "health-analytics",

    index: "06",

    title: "Obesity & Health Analytics",

    subtitle: healthAnalyticsEvidence.subtitle,

    category: "Analytics",

    context:
      "Graduate Data Analytics Project",

    color: "var(--dm-jade)",

    visual: "dashboard",

    featured: false,

    summary: healthAnalyticsEvidence.summary,

    problem: healthAnalyticsEvidence.problem,


    /* Original project evidence */

    image: {

      src:
        "/images/projects/health-analytics.png",

      alt:
        "Conceptual illustration of obesity-related lifestyle and demographic analytics",

      caption:
        "Project artwork from the original portfolio.",

    },


    /* Dataset and methodology evidence */

    metrics: healthAnalyticsEvidence.metrics,


    methodology: healthAnalyticsEvidence.methodology,


    implementation: healthAnalyticsEvidence.implementation,


    outcomes: healthAnalyticsEvidence.findings,


    limitations: healthAnalyticsEvidence.limitations,


    technologies: healthAnalyticsEvidence.technologies,


    /* Supporting project repository */

    links: [

      {

        label: "View GitHub repository",

        href:
          "https://github.com/Drashti30/Lifestyle-Determinants-of-Obesity-A-Detailed-Analysis-Using-Synthetic-Data",

      },

    ],

  },


  /* =======================================================
     PROJECT 07 — MANUFACTURING INTELLIGENCE

     Professional business intelligence experience.
     Enterprise reporting and operational analytics.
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

    color: "var(--dm-data-purple)",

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


  /* =======================================================
     PROJECT 08 — DYNAMIC PRICING FRAMEWORK

     Restored from the original professional portfolio.

     Retail analytics, pricing strategy and structured
     analytical decision-making.

     Conceptual decision framework rather than a
     benchmarked production pricing engine.
     ======================================================= */

  {

    id: "dynamic-pricing",

    index: "08",

    title: "Dynamic Pricing Framework",

    subtitle:
      "Retail Analytics & Pricing Decision Strategy",

    category: "Analytics",

    context:
      "Applied Business Analytics & Strategy Project",

    color: "var(--dm-data-coral)",

    visual: "forecast",

    featured: false,

    summary:
      "A decision framework connecting customer behavior, demand patterns, market conditions and competitive signals to support structured retail pricing decisions.",

    problem:
      "Retail pricing decisions require consideration of changing demand, customer behavior and competitive market conditions. A structured framework can help organize these factors into a practical decision process.",


    /* Original portfolio project artwork */

    image: {

      src:
        "/images/projects/dynamic-pricing.png",

      alt:
        "Conceptual illustration of retail pricing analytics and market intelligence",

      caption:
        "Dynamic Pricing Framework artwork from the original portfolio.",

    },


    /* Framework methodology */

    methodology: [

      "Customer behavior analysis.",

      "Demand pattern investigation.",

      "Market condition assessment.",

      "Competitive signal analysis.",

      "Pricing decision framework design.",

    ],


    /* Framework implementation */

    implementation: [

      "Designed a framework incorporating customer behavior as an input to pricing decisions.",

      "Considered demand patterns and changing market conditions.",

      "Incorporated competitive signals into the decision framework.",

      "Connected retail analytics with structured business decision-making.",

    ],


    /* Framework deliverables */

    outcomes: [

      "Developed a conceptual framework for evaluating retail pricing decisions.",

      "Organized customer, demand, market and competitive information into a unified analytical perspective.",

      "Connected analytical reasoning with business pricing strategy.",

    ],


    /* Evidence and implementation boundaries */

    limitations: [

      "Presented as a decision framework rather than a validated production pricing engine.",

      "No independently verified revenue improvement or model accuracy is claimed.",

      "No live pricing system or public source-code repository is provided.",

      "Further evaluation would require historical pricing, demand and business outcome data.",

    ],


    technologies: [

      "Retail Analytics",

      "Pricing Strategy",

      "Customer Analytics",

      "Demand Analysis",

      "Market Intelligence",

      "Competitive Analysis",

      "Decision Frameworks",

      "Business Strategy",

    ],

  },

];


/* =========================================================
   03 — PROJECT FILTER CONFIGURATION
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


/* =========================================================
   04 — PROJECT KNOWLEDGE UTILITIES

   Reusable utilities for:

   - Project Archive
   - Dedicated project pages
   - Portfolio AI Assistant
   - Command palette
   - SEO metadata
   - Related project recommendations
   ========================================================= */


/**
 * Retrieve a project using its unique identifier.
 */
export function getProjectById(
  id: string
): Project | undefined {

  return projects.find(

    (project) => project.id === id

  );

}


/**
 * Retrieve all featured projects.
 */
export function getFeaturedProjects():
  readonly Project[] {

  return projects.filter(

    (project) => project.featured

  );

}


/**
 * Retrieve projects belonging to a selected category.
 */
export function getProjectsByCategory(
  category: ProjectFilter
): readonly Project[] {

  if (category === "All") {

    return projects;

  }

  return projects.filter(

    (project) =>
      project.category === category

  );

}


/**
 * Search published project information.
 *
 * Searches titles, descriptions, technologies,
 * methodologies and documented outcomes.
 */
export function searchProjects(
  query: string
): readonly Project[] {

  const normalizedQuery = query
    .trim()
    .toLowerCase();

  if (!normalizedQuery) {

    return projects;

  }

  const searchTerms = normalizedQuery
    .split(/\s+/)
    .filter(Boolean);

  return projects.filter((project) => {

    const searchableContent = [

      project.title,

      project.subtitle,

      project.category,

      project.context,

      project.summary,

      project.problem,

      ...project.technologies,

      ...project.methodology,

      ...project.implementation,

      ...project.outcomes,

    ].join(" ").toLowerCase();

    return searchTerms.every(

      (term) =>
        searchableContent.includes(term)

    );

  });

}


/**
 * Retrieve related projects.
 *
 * Prioritizes matching categories and shared
 * technologies without introducing fabricated
 * similarity metrics.
 */
export function getRelatedProjects(
  projectId: string,
  limit = 3
): readonly Project[] {

  const currentProject =
    getProjectById(projectId);

  if (!currentProject) {

    return [];

  }

  const currentTechnologies = new Set(

    currentProject.technologies.map(

      (technology) =>
        technology.toLowerCase()

    )

  );

  const relatedProjects = projects

    .filter(

      (project) =>
        project.id !== projectId

    )

    .map((project) => {

      const sharedTechnologies =
        project.technologies.filter(

          (technology) =>

            currentTechnologies.has(
              technology.toLowerCase()
            )

        ).length;

      const categoryMatch =

        project.category ===
        currentProject.category

          ? 3

          : 0;

      return {

        project,

        relevance:
          sharedTechnologies +
          categoryMatch,

      };

    })

    .filter(

      (entry) => entry.relevance > 0

    )

    .sort(

      (first, second) =>

        second.relevance -
        first.relevance

    );

  const maximumResults =
    Number.isFinite(limit)

      ? Math.max(0, Math.floor(limit))

      : 3;

  return relatedProjects

    .slice(0, maximumResults)

    .map((entry) => entry.project);

}


/* =========================================================
   05 — PROJECT ARCHIVE SUMMARY
   ========================================================= */

export const projectArchiveSummary = {

  totalProjects:
    projects.length,

  featuredProjects:
    projects.filter(
      (project) => project.featured
    ).length,

  repositoryProjects:
    projects.filter(

      (project) =>

        project.links?.some(

          (link) =>

            link.href.startsWith(
              "https://github.com/"
            )

        ) ?? false

    ).length,

  categories:
    projectFilters.length - 1,

} as const;


/* =========================================================
   END — PROJECT KNOWLEDGE CONFIGURATION V3.0

   Eight interdisciplinary projects.
   Source-grounded scientific evidence.
   Professional and academic implementations.
   Extensible project knowledge architecture.

   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Understand. Analyze. Activate.

   Intelligence without boundaries.
   ========================================================= */