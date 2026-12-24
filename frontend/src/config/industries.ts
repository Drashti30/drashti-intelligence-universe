/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Industry Intelligence Configuration v1.0
   ========================================================= */

export type IndustryExperience =
  | "Professional Experience"
  | "Research Experience"
  | "Project Experience"
  | "Transferable Capabilities"
  | "Potential Applications"
  | "Developing Interests";

export type IndustryEvidence = {
  title: string;
  description: string;
  href: string;
};

export type IndustryApplication = {
  title: string;
  description: string;
};

export type Industry = {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  color: string;
  experience: IndustryExperience;
  description: string;
  challenges: readonly string[];
  methodologies: readonly string[];
  technologies: readonly string[];
  applications: readonly IndustryApplication[];
  potentialValue: readonly string[];
  evidence: readonly IndustryEvidence[];
};

export const industries: readonly Industry[] = [

  /* =====================================================
     01 — HEALTHCARE & LIFE SCIENCES
     ===================================================== */

  {
    id: "healthcare",
    index: "01",

    title: "Healthcare & Life Sciences",

    shortTitle: "Healthcare",

    tagline: "Intelligence with human consequence.",

    color: "var(--dm-data-green)",

    experience: "Research Experience",

    description:
      "Exploring the intersection of healthcare, computational intelligence and scientific evaluation through clinical language modeling, medical imaging research and health-related analytics.",

    challenges: [
      "Reliability of clinical information.",
      "Complex and unstructured medical documentation.",
      "Interpretability of healthcare AI systems.",
      "Data quality, privacy and scientific validation.",
    ],

    methodologies: [
      "Clinical NLP",
      "Large Language Model Evaluation",
      "Medical Image Classification",
      "Predictive Modeling",
      "Statistical Analysis",
      "Factual Grounding",
    ],

    technologies: [
      "Python",
      "Hugging Face",
      "Mistral-7B",
      "CNN",
      "SVM",
      "Tableau",
      "SQL",
    ],

    applications: [
      {
        title: "Clinical Information Intelligence",
        description:
          "Evaluating the reliability and relevance of AI-generated clinical summaries.",
      },
      {
        title: "Medical Imaging Research",
        description:
          "Investigating computational classification methods for imaging datasets.",
      },
      {
        title: "Healthcare Analytics",
        description:
          "Exploring health-related patterns through statistical and visual analysis.",
      },
    ],

    potentialValue: [
      "More reliable evaluation of clinical AI systems.",
      "Improved understanding of complex healthcare data.",
      "Evidence-driven support for healthcare research.",
    ],

    evidence: [
      {
        title: "MedEval",
        description:
          "Academic research on multidimensional clinical language model evaluation.",
        href: "#research",
      },
      {
        title: "Medical Imaging Research",
        description:
          "Exploratory CNN and SVM classification research.",
        href: "#research",
      },
      {
        title: "Obesity & Health Analytics",
        description:
          "Exploratory healthcare data visualization project.",
        href: "#projects",
      },
    ],
  },

  /* =====================================================
     02 — BANKING & FINANCIAL SERVICES
     ===================================================== */

  {
    id: "finance",
    index: "02",

    title: "Banking & Financial Services",

    shortTitle: "Finance",

    tagline: "Understanding uncertainty through data.",

    color: "var(--dm-champagne)",

    experience: "Project Experience",

    description:
      "Applying statistical reasoning, predictive analytics and time-series methodologies to financial data while exploring transferable applications in banking, risk management and financial technology.",

    challenges: [
      "Financial uncertainty and market variability.",
      "Complex historical and transactional datasets.",
      "Risk identification and analytical monitoring.",
      "Reliable reporting and decision support.",
    ],

    methodologies: [
      "Time-Series Analysis",
      "Statistical Modeling",
      "Predictive Analytics",
      "Trend Analysis",
      "Anomaly Detection Concepts",
      "Risk Analytics Concepts",
    ],

    technologies: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Excel",
      "Tableau",
      "Scikit-learn",
    ],

    applications: [
      {
        title: "Financial Forecasting",
        description:
          "Exploring historical patterns and forecasting methodologies.",
      },
      {
        title: "Risk Intelligence",
        description:
          "Potential application of statistical modeling to risk-related analytical questions.",
      },
      {
        title: "Transaction Analytics",
        description:
          "Potential use of data integration and analytical methods for transaction monitoring.",
      },
    ],

    potentialValue: [
      "Improved visibility into financial trends.",
      "More structured analytical decision support.",
      "Better understanding of uncertainty and model limitations.",
    ],

    evidence: [
      {
        title: "Financial Market Intelligence",
        description:
          "Academic and applied time-series analysis project.",
        href: "#projects",
      },
      {
        title: "Predictive Modeling",
        description:
          "Transferable forecasting and statistical modeling capabilities.",
        href: "#expertise",
      },
    ],
  },

  /* =====================================================
     03 — TECHNOLOGY & ARTIFICIAL INTELLIGENCE
     ===================================================== */

  {
    id: "technology",
    index: "03",

    title: "Technology & Artificial Intelligence",

    shortTitle: "Technology",

    tagline: "Building the foundations of intelligence.",

    color: "var(--dm-data-blue)",

    experience: "Professional Experience",

    description:
      "Combining data science, artificial intelligence, data engineering and software engineering principles to investigate, develop and evaluate computational systems.",

    challenges: [
      "Reliability of intelligent systems.",
      "Complex and heterogeneous data environments.",
      "Model evaluation and generalization.",
      "Maintainability of computational applications.",
    ],

    methodologies: [
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "RAG",
      "RAFT",
      "Data Engineering",
      "Software Engineering",
      "Model Evaluation",
    ],

    technologies: [
      "Python",
      "SQL",
      "Hugging Face",
      "Scikit-learn",
      "BigQuery",
      "Spark",
      "React",
      "Git",
    ],

    applications: [
      {
        title: "Applied Artificial Intelligence",
        description:
          "Developing and evaluating machine learning and NLP applications.",
      },
      {
        title: "Knowledge-Grounded Systems",
        description:
          "Investigating retrieval-augmented and domain-adapted language models.",
      },
      {
        title: "Intelligent Data Infrastructure",
        description:
          "Creating structured data workflows and maintainable analytical systems.",
      },
    ],

    potentialValue: [
      "More reliable analytical and AI workflows.",
      "Improved data accessibility and quality.",
      "Evidence-driven computational development.",
    ],

    evidence: [
      {
        title: "Graduate AI Research",
        description:
          "RAG, RAFT and fine-tuning investigations.",
        href: "#research",
      },
      {
        title: "Sentiment Intelligence",
        description:
          "Interactive NLP classification application.",
        href: "#projects",
      },
      {
        title: "Software Engineering Experience",
        description:
          "Technical training and application development at Volansys.",
        href: "#work",
      },
    ],
  },

  /* =====================================================
     04 — RETAIL & E-COMMERCE
     ===================================================== */

  {
    id: "retail",
    index: "04",

    title: "Retail & E-Commerce",

    shortTitle: "Retail",

    tagline: "Connecting customer behavior with decisions.",

    color: "var(--dm-data-coral)",

    experience: "Project Experience",

    description:
      "Exploring how customer, transactional and operational data can support business intelligence, demand forecasting and measurable commercial decision-making.",

    challenges: [
      "Understanding customer behavior.",
      "Demand variability and inventory decisions.",
      "Fragmented transactional information.",
      "Measurement of commercial performance.",
    ],

    methodologies: [
      "Customer Analytics",
      "Exploratory Data Analysis",
      "Demand Forecasting Concepts",
      "KPI Development",
      "A/B Testing",
      "Segmentation Concepts",
    ],

    technologies: [
      "Python",
      "SQL",
      "Excel",
      "Tableau",
      "Power BI",
      "Pandas",
    ],

    applications: [
      {
        title: "Retail Performance Intelligence",
        description:
          "Analyzing transactions and business indicators through structured reporting.",
      },
      {
        title: "Customer Behavior Analytics",
        description:
          "Exploring behavioral patterns using analytical and statistical techniques.",
      },
      {
        title: "Demand Intelligence",
        description:
          "Potential application of forecasting methodologies to demand-related questions.",
      },
    ],

    potentialValue: [
      "Improved visibility into commercial performance.",
      "More informed customer-focused decisions.",
      "Reduced manual analytical effort.",
    ],

    evidence: [
      {
        title: "Retail Analytics Assignment",
        description:
          "Retail transaction analysis and dashboard-related onboarding work.",
        href: "#work",
      },
      {
        title: "Business Intelligence Capabilities",
        description:
          "Transferable dashboard development and KPI methodologies.",
        href: "#expertise",
      },
    ],
  },

  /* =====================================================
     05 — MANUFACTURING & SUPPLY CHAIN
     ===================================================== */

  {
    id: "manufacturing",
    index: "05",

    title: "Manufacturing & Supply Chain",

    shortTitle: "Manufacturing",

    tagline: "Making operational complexity visible.",

    color: "var(--dm-data-purple)",

    experience: "Professional Experience",

    description:
      "Connecting operational information, business intelligence and analytical reporting to support manufacturing performance visibility and organizational decision-making.",

    challenges: [
      "Fragmented operational information.",
      "Inconsistent performance indicators.",
      "Manual reporting processes.",
      "Operational and supply chain variability.",
    ],

    methodologies: [
      "Operational Analytics",
      "KPI Frameworks",
      "Dashboard Engineering",
      "Data Integration",
      "Trend Analysis",
      "Process Improvement",
    ],

    technologies: [
      "Tableau",
      "Tableau Server",
      "SQL Server",
      "Excel",
      "Python",
      "SQL",
    ],

    applications: [
      {
        title: "Manufacturing Intelligence",
        description:
          "Supporting visibility into operational indicators through analytical dashboards.",
      },
      {
        title: "Performance Monitoring",
        description:
          "Connecting structured business data with measurable performance indicators.",
      },
      {
        title: "Supply Chain Analytics",
        description:
          "Potential application of forecasting and analytical workflows to supply chain decisions.",
      },
    ],

    potentialValue: [
      "Improved operational visibility.",
      "More consistent performance reporting.",
      "Better-informed process improvement initiatives.",
    ],

    evidence: [
      {
        title: "Manufacturing Intelligence",
        description:
          "Professional enterprise dashboard and KPI experience.",
        href: "#projects",
      },
      {
        title: "BIT Infotech",
        description:
          "Business intelligence and client-facing analytics experience.",
        href: "#work",
      },
    ],
  },

  /* =====================================================
     06 — CONSULTING & BUSINESS STRATEGY
     ===================================================== */

  {
    id: "consulting",
    index: "06",

    title: "Consulting & Business Strategy",

    shortTitle: "Consulting",

    tagline: "Intelligence that informs direction.",

    color: "var(--accent)",

    experience: "Professional Experience",

    description:
      "Bridging analytical capabilities, business strategy and stakeholder collaboration to translate organizational challenges into structured, measurable decision frameworks.",

    challenges: [
      "Ambiguous organizational problems.",
      "Inconsistent business measurement.",
      "Disconnected technology and business objectives.",
      "Translating analytical findings into action.",
    ],

    methodologies: [
      "Strategic Analysis",
      "Business Intelligence",
      "KPI Frameworks",
      "Stakeholder Management",
      "Process Optimization",
      "Decision Support",
    ],

    technologies: [
      "Tableau",
      "Power BI",
      "Excel",
      "SQL",
      "Python",
    ],

    applications: [
      {
        title: "Business Transformation",
        description:
          "Connecting analytical insights with organizational improvement initiatives.",
      },
      {
        title: "Strategic Decision Intelligence",
        description:
          "Structuring business questions into measurable analytical frameworks.",
      },
      {
        title: "Performance Management",
        description:
          "Developing business indicators and analytical reporting capabilities.",
      },
    ],

    potentialValue: [
      "Better alignment between analytics and strategy.",
      "Improved performance visibility.",
      "More evidence-driven organizational decisions.",
    ],

    evidence: [
      {
        title: "Business Strategy & Analytics",
        description:
          "Professional consulting and analytical experience at BIT Infotech.",
        href: "#work",
      },
      {
        title: "Enterprise Business Intelligence",
        description:
          "Dashboard engineering and KPI development.",
        href: "#projects",
      },
    ],
  },

  /* =====================================================
     07 — EDUCATION & SCIENTIFIC RESEARCH
     ===================================================== */

  {
    id: "education",
    index: "07",

    title: "Education & Scientific Research",

    shortTitle: "Research",

    tagline: "Knowledge through systematic inquiry.",

    color: "var(--accent-secondary)",

    experience: "Research Experience",

    description:
      "Applying scientific methodology, computational experimentation and critical analysis to advance understanding of artificial intelligence and statistical learning.",

    challenges: [
      "Reliability of scientific conclusions.",
      "Reproducibility of computational experiments.",
      "Evaluation of emerging AI methodologies.",
      "Communicating complex technical knowledge.",
    ],

    methodologies: [
      "Experimental Design",
      "Scientific Literature Review",
      "Statistical Analysis",
      "Comparative Evaluation",
      "Reproducible Research",
      "Technical Communication",
    ],

    technologies: [
      "Python",
      "R",
      "Jupyter",
      "Hugging Face",
      "BigQuery",
      "GitHub",
    ],

    applications: [
      {
        title: "Computational Research",
        description:
          "Investigating scientific questions through analytical and machine learning methods.",
      },
      {
        title: "AI Evaluation Science",
        description:
          "Exploring methodological approaches to evaluating intelligent systems.",
      },
      {
        title: "Knowledge Communication",
        description:
          "Presenting research observations through structured documentation and visualization.",
      },
    ],

    potentialValue: [
      "More systematic computational investigations.",
      "Better communication of scientific findings.",
      "Evidence-based development of research methodologies.",
    ],

    evidence: [
      {
        title: "University of North Texas",
        description:
          "Graduate Research Assistant experience.",
        href: "#work",
      },
      {
        title: "Scientific Research Observatory",
        description:
          "Clinical AI, language model adaptation and medical imaging research.",
        href: "#research",
      },
    ],
  },

  /* =====================================================
     08 — MEDIA & DIGITAL PLATFORMS
     ===================================================== */

  {
    id: "media",
    index: "08",

    title: "Media & Digital Platforms",

    shortTitle: "Media",

    tagline: "Understanding digital behavior and language.",

    color: "var(--dm-data-green)",

    experience: "Transferable Capabilities",

    description:
      "Exploring how natural language processing, experimentation and user-oriented analytics can support the understanding of digital content and platform behavior.",

    challenges: [
      "Large volumes of unstructured content.",
      "Understanding user engagement.",
      "Interpreting sentiment and feedback.",
      "Measuring digital product performance.",
    ],

    methodologies: [
      "Natural Language Processing",
      "Sentiment Analysis",
      "Text Classification",
      "Experimentation",
      "Product Analytics Concepts",
      "Behavioral Analytics Concepts",
    ],

    technologies: [
      "Python",
      "NLTK",
      "Scikit-learn",
      "TF-IDF",
      "SQL",
      "Gradio",
    ],

    applications: [
      {
        title: "Content Intelligence",
        description:
          "Applying text classification to unstructured digital content.",
      },
      {
        title: "Audience Insights",
        description:
          "Potential application of sentiment analysis to audience feedback.",
      },
      {
        title: "Product Experimentation",
        description:
          "Applying transferable experimental and analytical methodologies to digital products.",
      },
    ],

    potentialValue: [
      "More structured understanding of textual feedback.",
      "Evidence-driven product evaluation.",
      "Improved visibility into content-related patterns.",
    ],

    evidence: [
      {
        title: "IMDb Sentiment Intelligence",
        description:
          "Natural language processing and interactive text classification project.",
        href: "#projects",
      },
      {
        title: "Statistical Experimentation",
        description:
          "Transferable hypothesis testing and analytical capabilities.",
        href: "#expertise",
      },
    ],
  },

  /* =====================================================
     09 — ENERGY & SUSTAINABILITY
     ===================================================== */

  {
    id: "energy",
    index: "09",

    title: "Energy & Sustainability",

    shortTitle: "Sustainability",

    tagline: "Data-driven thinking for long-term challenges.",

    color: "var(--dm-jade)",

    experience: "Potential Applications",

    description:
      "Exploring potential applications of statistical modeling, forecasting and analytical visualization to resource efficiency, environmental monitoring and sustainability-related decisions.",

    challenges: [
      "Understanding resource consumption.",
      "Forecasting variable demand.",
      "Measuring environmental performance.",
      "Supporting long-term analytical planning.",
    ],

    methodologies: [
      "Time-Series Forecasting",
      "Statistical Modeling",
      "Trend Analysis",
      "Data Visualization",
      "Optimization Concepts",
    ],

    technologies: [
      "Python",
      "SQL",
      "Pandas",
      "Tableau",
      "Power BI",
    ],

    applications: [
      {
        title: "Energy Demand Analytics",
        description:
          "Potential application of forecasting techniques to energy consumption patterns.",
      },
      {
        title: "Sustainability Reporting",
        description:
          "Potential use of KPI frameworks and visualization for environmental indicators.",
      },
      {
        title: "Resource Efficiency",
        description:
          "Exploring analytical approaches to understanding resource utilization.",
      },
    ],

    potentialValue: [
      "Improved visibility into consumption patterns.",
      "More structured sustainability reporting.",
      "Analytical support for long-term planning.",
    ],

    evidence: [
      {
        title: "Forecasting & Statistical Modeling",
        description:
          "Transferable methods from data science and financial analytics projects.",
        href: "#expertise",
      },
    ],
  },

  /* =====================================================
     10 — ENTREPRENEURSHIP & INNOVATION
     ===================================================== */

  {
    id: "innovation",
    index: "10",

    title: "Entrepreneurship & Innovation",

    shortTitle: "Innovation",

    tagline: "From curiosity to creation.",

    color: "var(--dm-data-coral)",

    experience: "Developing Interests",

    description:
      "Combining interdisciplinary thinking, technical experimentation and entrepreneurial curiosity to explore emerging opportunities and create meaningful computational prototypes.",

    challenges: [
      "Identifying meaningful problems.",
      "Testing early-stage ideas.",
      "Translating concepts into prototypes.",
      "Balancing technical feasibility and user value.",
    ],

    methodologies: [
      "Entrepreneurial Thinking",
      "Product Thinking",
      "Rapid Prototyping",
      "Problem Discovery",
      "Iterative Development",
      "Experimentation",
    ],

    technologies: [
      "Python",
      "React",
      "TypeScript",
      "JavaScript",
      "Gradio",
      "GitHub",
    ],

    applications: [
      {
        title: "AI-Enabled Prototypes",
        description:
          "Exploring intelligent applications through practical experimentation.",
      },
      {
        title: "Interactive Analytical Products",
        description:
          "Connecting computational capabilities with accessible user interfaces.",
      },
      {
        title: "Interdisciplinary Innovation",
        description:
          "Investigating opportunities at the intersection of technology, science and business.",
      },
    ],

    potentialValue: [
      "Faster exploration of technical ideas.",
      "Better understanding of practical feasibility.",
      "New opportunities for interdisciplinary collaboration.",
    ],

    evidence: [
      {
        title: "Interactive NLP Applications",
        description:
          "User-facing machine learning project experience.",
        href: "#projects",
      },
      {
        title: "The Intelligence Universe",
        description:
          "This independently developed interactive portfolio platform.",
        href: "#universe",
      },
    ],
  },
];

/* =========================================================
   END — INDUSTRY INTELLIGENCE CONFIGURATION
   ========================================================= */