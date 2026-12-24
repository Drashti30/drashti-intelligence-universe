/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Professional Experience Configuration v1.0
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

export const professionalExperience:
  readonly ProfessionalExperience[] = [

  /* 01 — SPACEBAR TECH SOLUTIONS */

  {
    id: "spacebar",
    company: "Spacebar Tech Solutions LLC",
    role: "Data Analyst",
    period: "Jul 2026 – Present",
    location: "United States · Remote",
    category: "Analytics",
    color: "var(--dm-jade)",

    summary:
      "Transforming multi-source business data into structured analytical workflows, reliable reporting systems and actionable decision support.",

    responsibilities: [
      "Integrate and analyze data from multiple business sources using Python, SQL and Excel.",
      "Develop analytical dashboards and KPI reporting workflows.",
      "Automate recurring data preparation and reporting tasks.",
      "Implement data-quality checks and validation procedures.",
      "Translate stakeholder requirements into measurable analytical indicators.",
    ],

    technologies: [
      "Python",
      "SQL",
      "Excel",
      "Data Integration",
      "Dashboard Development",
      "Data Quality",
      "Business Intelligence",
    ],

    metrics: [
      {
        value: "8",
        label: "Dashboards",
        context: "Dashboard development and reporting workflows.",
      },
      {
        value: "20+",
        label: "Data-quality checks",
        context: "Validation and data-quality procedures.",
      },
      {
        value: "3",
        label: "Stakeholders",
        context: "Stakeholder collaboration and requirements translation.",
      },
    ],
  },

  /* 02 — KGS TECHNOLOGY GROUP */

  {
    id: "kgs",
    company: "KGS Technology Group",
    role: "Associate Data Scientist",
    period: "Aug 2025 – Jun 2026",
    location: "United States · Remote",
    category: "Data Science",
    color: "var(--dm-data-blue)",

    summary:
      "Applying predictive modeling, statistical experimentation and analytical engineering to forecasting and business intelligence workflows.",

    responsibilities: [
      "Developed and evaluated predictive forecasting pipelines.",
      "Compared machine learning models and validated their performance.",
      "Applied statistical testing and analytical experimentation.",
      "Supported ETL validation and data preparation workflows.",
      "Automated recurring analytical processes and reporting tasks.",
    ],

    technologies: [
      "Python",
      "SQL",
      "Machine Learning",
      "Forecasting",
      "Statistical Testing",
      "ETL",
      "Model Validation",
    ],

    metrics: [
      {
        value: "5+",
        label: "Models evaluated",
        context: "Comparative model experimentation and validation.",
      },
      {
        value: "~80%",
        label: "Forecast accuracy",
        context: "Reported performance in forecasting work.",
      },
      {
        value: "~25%",
        label: "Preparation time reduction",
        context: "Estimated reduction in manual data preparation.",
      },
    ],
  },

  /* 03 — UNIVERSITY OF NORTH TEXAS */

  {
    id: "unt",
    company: "University of North Texas",
    role: "Graduate Research Assistant",
    period: "May 2024 – Dec 2024",
    location: "Denton, Texas, USA",
    category: "Research",
    color: "var(--dm-data-purple)",

    summary:
      "Investigating applied artificial intelligence and machine learning through scientific literature, controlled experimentation and computational evaluation.",

    responsibilities: [
      "Investigated retrieval-augmented approaches and model fine-tuning.",
      "Explored clinical language model applications.",
      "Evaluated model outputs using quantitative and qualitative methodologies.",
      "Conducted scientific literature reviews.",
      "Supported reproducible experimental workflows and research documentation.",
    ],

    technologies: [
      "Python",
      "Hugging Face",
      "BigQuery",
      "Large Language Models",
      "RAG",
      "RAFT",
      "Fine-Tuning",
      "Research Methodology",
    ],

    metrics: [],
  },

  /* 04 — BIT INFOTECH */

  {
    id: "bit-strategy",
    company: "BIT Infotech",
    role: "Business Strategy & Analytics Consultant",
    period: "Jan 2022 – Jun 2023",
    location: "Vadodara, Gujarat, India",
    category: "Strategy",
    color: "var(--dm-champagne)",

    summary:
      "Connecting business strategy, analytical capabilities and technology implementation to support organizational performance and client decision-making.",

    responsibilities: [
      "Developed KPI frameworks and business intelligence solutions.",
      "Supported analytical and strategic initiatives across multiple client organizations.",
      "Created dashboards and reporting systems using Tableau and SQL Server.",
      "Coordinated team activities and client requirements.",
      "Applied predictive analytics and analytical insights to business challenges.",
    ],

    technologies: [
      "Tableau",
      "Tableau Server",
      "SQL Server",
      "Business Analytics",
      "Strategic Analysis",
      "KPI Frameworks",
      "Stakeholder Management",
    ],

    metrics: [
      {
        value: "6",
        label: "Clients supported",
        context: "Client-facing analytics and consulting activities.",
      },
      {
        value: "10",
        label: "Team members",
        context: "Team management and coordination.",
      },
      {
        value: "~15%",
        label: "Operational improvement",
        context: "Reported improvement associated with business initiatives.",
      },
    ],
  },

  /* 05 — VOLANSYS TECHNOLOGIES */

  {
    id: "volansys",
    company: "Volansys Technologies",
    role: "Trainee Engineer",
    period: "Aug 2021 – Dec 2021",
    location: "Ahmedabad, Gujarat, India",
    category: "Engineering",
    color: "var(--dm-data-green)",

    summary:
      "Developing practical software engineering capabilities through application development, database integration and technical experimentation.",

    responsibilities: [
      "Developed practical software applications and engineering exercises.",
      "Worked with Python-based backend development.",
      "Explored React-based frontend development.",
      "Implemented database integration and REST API workflows.",
      "Applied structured programming and software development fundamentals.",
    ],

    technologies: [
      "Python",
      "Flask",
      "React",
      "MySQL",
      "SQL Server",
      "REST APIs",
      "Git",
    ],

    metrics: [],
  },

  /* 06 — BRAINYBEAM TECHNOLOGIES */

  {
    id: "brainybeam",
    company: "BrainyBeam Technologies",
    role: "Data Science Intern",
    period: "May 2021",
    location: "India · Remote",
    category: "Data Science",
    color: "var(--dm-data-blue)",

    summary:
      "Building foundational practical experience in data science and computational problem-solving.",

    responsibilities: [
      "Explored fundamental data science concepts.",
      "Applied Python to practical analytical exercises.",
      "Developed familiarity with data preparation and analytical methodologies.",
    ],

    technologies: [
      "Python",
      "Data Science",
      "Data Analysis",
    ],

    metrics: [],
  },

  /* 07 — EARLY ANALYTICAL EXPERIENCE */

  {
    id: "bit-analyst",
    company: "BIT Infotech",
    role: "Data Analyst",
    period: "Mar 2020 – Mar 2021",
    location: "Vadodara, Gujarat, India",
    category: "Analytics",
    color: "var(--dm-jade)",

    summary:
      "Establishing a professional foundation in business data analysis, reporting and analytical problem-solving.",

    responsibilities: [
      "Supported business data analysis and reporting activities.",
      "Explored operational datasets and analytical requirements.",
      "Developed foundational business intelligence capabilities.",
    ],

    technologies: [
      "Data Analysis",
      "Business Reporting",
      "Business Intelligence",
    ],

    metrics: [],
  },
];

/* =========================================================
   EXPERIENCE FILTER CONFIGURATION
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