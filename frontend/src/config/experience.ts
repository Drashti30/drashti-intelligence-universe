/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Professional Experience Configuration
   Version: 2.0

   Professional Achievements & Industry Impact
   ========================================================= */

export type ExperienceCategory =
  | "Data Science"
  | "Analytics"
  | "Research"
  | "Strategy"
  | "Engineering";

export type ExperienceMetric = {
  value: string;
  label: string;
  context: string;
};

export type ProfessionalExperience = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  category: ExperienceCategory;
  color: string;
  summary: string;
  responsibilities: readonly string[];
  technologies: readonly string[];
  metrics: readonly ExperienceMetric[];
};

/* =========================================================
   PROFESSIONAL EXPERIENCE
   ========================================================= */

export const professionalExperience:
  readonly ProfessionalExperience[] = [

  /* =======================================================
     01 — SPACEBAR TECH SOLUTIONS LLC
     ======================================================= */

  {
    id: "spacebar",

    company: "Spacebar Tech Solutions LLC",

    role: "Data Analyst",

    period: "Jul 2026 – Present",

    location: "United States · Remote",

    category: "Analytics",

    color: "var(--dm-jade)",

    summary:
      "Transforming multi-source business data into reliable analytical systems, automated reporting workflows and actionable business intelligence through data engineering, statistical analysis and stakeholder collaboration.",

    responsibilities: [
      "Integrated and analyzed more than 50,000 transactional records using Python, SQL, Pandas, NumPy and Excel.",

      "Automated recurring ETL and data preparation workflows, reducing manual processing effort by approximately 25%.",

      "Developed eight KPI dashboards and reporting solutions to support operational monitoring and business decisions.",

      "Identified and investigated more than 20 data-quality discrepancies through structured validation procedures.",

      "Collaborated with three stakeholders to translate business requirements into measurable analytical indicators.",

      "Supported data consistency, reporting reliability and evidence-driven decision-making across analytical workflows.",
    ],

    technologies: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Excel",
      "ETL",
      "Data Integration",
      "Data Validation",
      "Data Visualization",
      "KPI Development",
      "Business Intelligence",
      "Stakeholder Management",
    ],

    metrics: [
      {
        value: "50K+",
        label: "Transactions analyzed",
        context:
          "Transactional records processed through analytical workflows.",
      },

      {
        value: "~25%",
        label: "Processing reduction",
        context:
          "Estimated reduction in manual processing effort through automation.",
      },

      {
        value: "8",
        label: "KPI dashboards",
        context:
          "Operational reporting and dashboard development.",
      },

      {
        value: "20+",
        label: "Data discrepancies",
        context:
          "Data-quality issues identified and investigated.",
      },

      {
        value: "3",
        label: "Stakeholders",
        context:
          "Business requirements and analytical collaboration.",
      },
    ],
  },


  /* =======================================================
     02 — KGS TECHNOLOGY GROUP
     ======================================================= */

  {
    id: "kgs",

    company: "KGS Technology Group",

    role: "Associate Data Scientist",

    period: "Aug 2025 – Jun 2026",

    location: "United States · Remote",

    category: "Data Science",

    color: "var(--dm-data-blue)",

    summary:
      "Applying statistical modeling, machine learning, predictive analytics and analytical engineering to forecasting pipelines, model evaluation and business intelligence workflows.",

    responsibilities: [
      "Developed predictive forecasting pipelines to support analytical and business planning requirements.",

      "Evaluated more than five machine learning models using comparative experimentation, cross-validation and hyperparameter tuning.",

      "Achieved approximately 80% reported forecasting accuracy within the evaluated forecasting workflows.",

      "Applied A/B testing, hypothesis testing and statistical analysis to investigate model and business performance.",

      "Automated data preparation and ETL workflows, reducing manual preparation effort by approximately 25%.",

      "Collaborated with engineering and business teams to validate data pipelines, analytical outputs and reporting requirements.",
    ],

    technologies: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Machine Learning",
      "Predictive Modeling",
      "Time Series Analysis",
      "Forecasting",
      "Cross-Validation",
      "Hyperparameter Tuning",
      "A/B Testing",
      "Hypothesis Testing",
      "ETL",
      "Model Evaluation",
    ],

    metrics: [
      {
        value: "~80%",
        label: "Forecast accuracy",
        context:
          "Reported performance within evaluated forecasting workflows.",
      },

      {
        value: "5+",
        label: "Models evaluated",
        context:
          "Comparative experimentation and predictive model validation.",
      },

      {
        value: "~25%",
        label: "Preparation reduction",
        context:
          "Estimated reduction in manual data preparation effort.",
      },
    ],
  },


  /* =======================================================
     03 — UNIVERSITY OF NORTH TEXAS
     ======================================================= */

  {
    id: "unt",

    company: "University of North Texas",

    role: "Graduate Research Assistant",

    period: "May 2024 – Dec 2024",

    location: "Denton, Texas, USA",

    category: "Research",

    color: "var(--dm-data-purple)",

    summary:
      "Investigating artificial intelligence, large language models, biomedical informatics and computational research through controlled experimentation, scientific literature analysis and reproducible evaluation methodologies.",

    responsibilities: [
      "Investigated retrieval-augmented generation, retrieval-augmented fine-tuning and model adaptation approaches.",

      "Explored large language model applications for clinical text processing and knowledge-grounded artificial intelligence.",

      "Conducted experimental MRI classification research using convolutional neural networks, support vector machines and structured image preprocessing.",

      "Achieved approximately 80% classification accuracy within experimental MRI evaluation workflows.",

      "Optimized research data retrieval workflows using Python and BigQuery, with a reported retrieval time reduction of approximately 30%.",

      "Reviewed more than 50 scientific research papers to investigate existing methodologies, limitations and research opportunities.",

      "Supported reproducible computational experiments, research documentation and quantitative and qualitative evaluation.",
    ],

    technologies: [
      "Python",
      "TensorFlow",
      "Hugging Face",
      "BigQuery",
      "GitHub",
      "Large Language Models",
      "Natural Language Processing",
      "Computer Vision",
      "Convolutional Neural Networks",
      "Support Vector Machines",
      "RAG",
      "RAFT",
      "Fine-Tuning",
      "Clinical AI",
      "Scientific Research",
      "Model Evaluation",
    ],

    metrics: [
      {
        value: "50+",
        label: "Research papers reviewed",
        context:
          "Scientific literature investigation and methodological analysis.",
      },

      {
        value: "~80%",
        label: "MRI classification accuracy",
        context:
          "Experimental classification performance, not clinical validation.",
      },

      {
        value: "~30%",
        label: "Retrieval time reduction",
        context:
          "Reported improvement within research data retrieval workflows.",
      },
    ],
  },


  /* =======================================================
     04 — BIT INFOTECH
     BUSINESS STRATEGY & ANALYTICS
     ======================================================= */

  {
    id: "bit-strategy",

    company: "BIT Infotech",

    role: "Business Strategy & Analytics Consultant",

    period: "Jan 2022 – Jun 2023",

    location: "Vadodara, Gujarat, India",

    category: "Strategy",

    color: "var(--dm-champagne)",

    summary:
      "Connecting business strategy, data science, technology implementation and organizational leadership to support enterprise performance, client decision-making and analytical transformation.",

    responsibilities: [
      "Analyzed more than 100,000 business records using multivariate analysis and analytical investigation.",

      "Developed KPI frameworks, performance monitoring systems and business intelligence solutions.",

      "Delivered analytical recommendations associated with approximately 15% improvement in operational efficiency.",

      "Supported reporting process improvements associated with approximately 20% improvement in reporting accuracy.",

      "Developed Tableau dashboards and integrated analytical reporting systems with Microsoft SQL Server.",

      "Applied predictive analytics and natural language processing techniques to business challenges.",

      "Managed and coordinated a team of ten professionals across analytical and business initiatives.",

      "Supported six client organizations, including John Deere and Alembic Hospitals, through analytics and consulting activities.",

      "Delivered training and knowledge-sharing initiatives reaching more than 500 participants.",
    ],

    technologies: [
      "Python",
      "SQL",
      "Tableau",
      "Tableau Server",
      "Microsoft SQL Server",
      "Predictive Analytics",
      "Multivariate Analysis",
      "Natural Language Processing",
      "Business Intelligence",
      "KPI Frameworks",
      "Business Strategy",
      "Client Management",
      "Team Leadership",
      "Data Storytelling",
    ],

    metrics: [
      {
        value: "100K+",
        label: "Records analyzed",
        context:
          "Business data investigation and multivariate analysis.",
      },

      {
        value: "~15%",
        label: "Operational efficiency",
        context:
          "Reported improvement associated with analytical recommendations.",
      },

      {
        value: "~20%",
        label: "Reporting accuracy",
        context:
          "Reported improvement associated with reporting initiatives.",
      },

      {
        value: "10",
        label: "Team members",
        context:
          "Team leadership, coordination and project collaboration.",
      },

      {
        value: "6",
        label: "Client organizations",
        context:
          "Client-facing analytics and strategic consulting activities.",
      },

      {
        value: "500+",
        label: "Participants trained",
        context:
          "Training and professional knowledge-sharing initiatives.",
      },
    ],
  },


  /* =======================================================
     05 — VOLANSYS TECHNOLOGIES
     ======================================================= */

  {
    id: "volansys",

    company: "Volansys Technologies",

    role: "Intern / Trainee Engineer",

    period: "Aug 2021 – Dec 2021",

    location: "Ahmedabad, Gujarat, India",

    category: "Engineering",

    color: "var(--dm-data-green)",

    summary:
      "Developing practical software engineering capabilities through full-stack application development, backend systems, database integration and structured technical problem-solving.",

    responsibilities: [
      "Completed more than ten practical software development projects and engineering exercises.",

      "Developed Python and Flask backend applications with REST API functionality.",

      "Built frontend application components using React and web development technologies.",

      "Integrated applications with MySQL and Microsoft SQL Server databases.",

      "Worked on database queries, query optimization and application data handling.",

      "Applied object-oriented programming, software testing and structured development practices.",

      "Maintained technical documentation and supported application debugging and validation.",
    ],

    technologies: [
      "Python",
      "Flask",
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "MySQL",
      "Microsoft SQL Server",
      "REST APIs",
      "Object-Oriented Programming",
      "Software Testing",
      "Git",
    ],

    metrics: [
      {
        value: "10+",
        label: "Development projects",
        context:
          "Practical applications and structured engineering assignments.",
      },
    ],
  },


  /* =======================================================
     06 — BRAINYBEAM TECHNOLOGIES
     ======================================================= */

  {
    id: "brainybeam",

    company: "BrainyBeam Technologies",

    role: "Data Science Intern",

    period: "May 2021",

    location: "India · Remote",

    category: "Data Science",

    color: "var(--dm-data-blue)",

    summary:
      "Developing foundational experience in applied data science through practical analytical projects, predictive techniques and computational problem-solving.",

    responsibilities: [
      "Completed three foundational data science projects.",

      "Explored weather data analysis and predictive methodologies.",

      "Investigated music-related sentiment analysis using text processing techniques.",

      "Developed a book recommendation project to explore recommendation system fundamentals.",

      "Applied Python-based data preparation, exploratory analysis and computational problem-solving.",
    ],

    technologies: [
      "Python",
      "Data Science",
      "Data Analysis",
      "Exploratory Data Analysis",
      "Machine Learning",
      "Sentiment Analysis",
      "Recommendation Systems",
      "Data Preparation",
    ],

    metrics: [
      {
        value: "3",
        label: "Data science projects",
        context:
          "Weather analysis, music sentiment and book recommendations.",
      },
    ],
  },


  /* =======================================================
     07 — BIT INFOTECH
     EARLY ANALYTICAL EXPERIENCE
     ======================================================= */

  {
    id: "bit-analyst",

    company: "BIT Infotech",

    role: "Data Analyst",

    period: "Mar 2020 – Mar 2021",

    location: "Vadodara, Gujarat, India",

    category: "Analytics",

    color: "var(--dm-jade)",

    summary:
      "Establishing a professional foundation in business data analysis, statistical investigation, reporting and structured analytical problem-solving.",

    responsibilities: [
      "Supported business data analysis and operational reporting activities.",

      "Used Python and SQL to investigate structured datasets.",

      "Applied exploratory data analysis and foundational statistical techniques to identify meaningful patterns.",

      "Supported data preparation, validation and reporting workflows.",

      "Translated business questions into structured analytical investigations.",

      "Developed foundational capabilities in business intelligence and data-driven decision support.",
    ],

    technologies: [
      "Python",
      "SQL",
      "Excel",
      "Exploratory Data Analysis",
      "Statistical Analysis",
      "Data Preparation",
      "Business Reporting",
      "Business Intelligence",
    ],

    metrics: [],
  },
];


/* =========================================================
   EXPERIENCE FILTER CONFIGURATION

   Existing identifiers preserved for compatibility
   ========================================================= */

export const experienceFilters = [
  "All",
  "Data Science",
  "Analytics",
  "Research",
  "Strategy",
  "Engineering",
] as const;

export type ExperienceFilter =
  (typeof experienceFilters)[number];


/* =========================================================
   END — PROFESSIONAL EXPERIENCE CONFIGURATION V2.0
   ========================================================= */