/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Professional Expertise Configuration v1.0
   ========================================================= */

export type ExpertiseDiscipline = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  technologies: readonly string[];
  methodologies: readonly string[];
  applications: readonly string[];
};

export const expertiseDisciplines = [

  {
    id: "data-science",
    index: "01",
    title: "Data Science",
    subtitle: "From information to intelligence.",

    description:
      "Applying statistical reasoning, computational methods and predictive modeling to understand complex datasets and support evidence-based decisions.",

    color: "var(--accent)",

    technologies: [
      "Python",
      "R",
      "SQL",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Jupyter",
    ],

    methodologies: [
      "Statistical Analysis",
      "Predictive Modeling",
      "Time-Series Forecasting",
      "Feature Engineering",
      "Experimental Design",
      "Model Validation",
    ],

    applications: [
      "Business forecasting",
      "Financial market analysis",
      "Predictive decision support",
      "Pattern discovery",
    ],
  },

  {
    id: "artificial-intelligence",
    index: "02",
    title: "AI & Machine Learning",
    subtitle: "Learning beyond programmed rules.",

    description:
      "Exploring, developing and evaluating machine learning systems, natural language processing models and generative AI architectures.",

    color: "var(--dm-data-blue)",

    technologies: [
      "Scikit-learn",
      "TensorFlow",
      "Hugging Face",
      "Transformers",
      "NLTK",
      "Gradio",
    ],

    methodologies: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Deep Learning",
      "Natural Language Processing",
      "LLM Evaluation",
      "RAG",
      "RAFT",
      "Fine-Tuning",
    ],

    applications: [
      "Clinical text summarization",
      "Sentiment analysis",
      "Intelligent document processing",
      "Model performance evaluation",
    ],
  },

  {
    id: "engineering",
    index: "03",
    title: "Data & Software Engineering",
    subtitle: "Building reliable foundations.",

    description:
      "Designing data workflows and applying software engineering principles to create structured, maintainable computational solutions.",

    color: "var(--dm-data-green)",

    technologies: [
      "Python",
      "SQL",
      "BigQuery",
      "Apache Spark",
      "Hadoop",
      "Hive",
      "MySQL",
      "SQL Server",
      "Git",
    ],

    methodologies: [
      "ETL Pipelines",
      "Data Quality",
      "Data Warehousing",
      "Relational Data Modeling",
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Low-Level Design",
      "Design Patterns",
      "REST APIs",
    ],

    applications: [
      "Multi-source data integration",
      "Automated data workflows",
      "Data validation",
      "Application development",
    ],
  },

  {
    id: "analytics",
    index: "04",
    title: "Data & Business Analytics",
    subtitle: "Evidence that drives decisions.",

    description:
      "Translating business questions into analytical frameworks, measurable indicators and actionable recommendations.",

    color: "var(--dm-jade)",

    technologies: [
      "SQL",
      "Python",
      "Microsoft Excel",
      "SPSS",
      "Tableau",
      "Power BI",
    ],

    methodologies: [
      "Exploratory Data Analysis",
      "KPI Development",
      "Hypothesis Testing",
      "A/B Testing",
      "Trend Analysis",
      "Root Cause Analysis",
    ],

    applications: [
      "Operational performance",
      "Business reporting",
      "Customer insights",
      "Process optimization",
    ],
  },

  {
    id: "visualization",
    index: "05",
    title: "Data Visualization",
    subtitle: "Making complexity understandable.",

    description:
      "Communicating analytical findings through intuitive dashboards, visual narratives and accessible information design.",

    color: "var(--dm-data-purple)",

    technologies: [
      "Tableau",
      "Tableau Server",
      "Power BI",
      "Matplotlib",
      "Excel",
      "SVG",
    ],

    methodologies: [
      "Dashboard Development",
      "Visual Analytics",
      "Data Storytelling",
      "Information Design",
      "Executive Reporting",
    ],

    applications: [
      "Executive dashboards",
      "Manufacturing KPIs",
      "Healthcare analytics",
      "Financial visualization",
    ],
  },

  {
    id: "research",
    index: "06",
    title: "Scientific Research",
    subtitle: "Questions before conclusions.",

    description:
      "Investigating scientific problems through literature review, controlled experimentation, computational evaluation and critical analysis.",

    color: "var(--accent-secondary)",

    technologies: [
      "Python",
      "Hugging Face",
      "BigQuery",
      "Jupyter",
      "GitHub",
    ],

    methodologies: [
      "Literature Review",
      "Experimental Methodology",
      "LLM Benchmarking",
      "ROUGE",
      "BLEU",
      "Clinical Evaluation",
      "Discrepancy Analysis",
      "Reproducible Research",
    ],

    applications: [
      "Clinical AI research",
      "Medical text summarization",
      "Comparative model evaluation",
      "Applied machine learning research",
    ],
  },

  {
    id: "strategy",
    index: "07",
    title: "Business & Strategy",
    subtitle: "Intelligence with direction.",

    description:
      "Connecting analytical capabilities with organizational objectives, business transformation and strategic decision-making.",

    color: "var(--dm-champagne)",

    technologies: [
      "Tableau",
      "Power BI",
      "Excel",
      "SQL",
    ],

    methodologies: [
      "Strategic Analysis",
      "Business Intelligence",
      "Management Consulting",
      "Stakeholder Management",
      "KPI Frameworks",
      "Process Improvement",
      "Decision Support",
    ],

    applications: [
      "Business transformation",
      "Operational efficiency",
      "Client analytics",
      "Strategic planning",
    ],
  },

  {
    id: "innovation",
    index: "08",
    title: "Innovation & Entrepreneurship",
    subtitle: "Exploring what could be possible.",

    description:
      "Combining scientific curiosity, technical experimentation and entrepreneurial thinking to explore emerging opportunities and solve interdisciplinary problems.",

    color: "var(--dm-data-coral)",

    technologies: [
      "Python",
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Gradio",
      "GitHub",
    ],

    methodologies: [
      "Entrepreneurial Thinking",
      "Product Thinking",
      "Rapid Prototyping",
      "Problem Discovery",
      "Iterative Development",
      "Interdisciplinary Collaboration",
    ],

    applications: [
      "AI-enabled prototypes",
      "Digital products",
      "Interactive analytical tools",
      "Technology-enabled innovation",
    ],
  },

] as const satisfies readonly ExpertiseDiscipline[];