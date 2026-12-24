/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Centralized Professional Identity Configuration

   Version: 2.1

   Understand. Analyze. Activate.
   ========================================================= */

export const identity = {

  /* =======================================================
     01. PERSONAL IDENTITY
     ======================================================= */

  name: "Drashti Mehta",

  fullName: "Drashti Miteshkumar Mehta",

  initials: "DM",

  primaryRole: "Data Scientist",

  professionalHeadline:
    "Data Scientist | AI, Analytics & Research",

  professionalRoles: [
    "Data Scientist",
    "AI & ML Practitioner",
    "Researcher",
    "Strategic Thinker",
  ],

  brand: "The Intelligence Universe",


  /* =======================================================
     02. BRAND IDENTITY
     ======================================================= */

  headline: {
    primary: "Intelligence",
    secondary: "without boundaries.",
  },

  philosophy: [
    "Understand",
    "Analyze",
    "Activate",
  ],

  positioning:
    "Connecting science, engineering and strategy to transform complex data into meaningful intelligence.",

  perspective:
    "Global perspective. Interdisciplinary thinking.",


  /* =======================================================
     03. PERSONAL PHOTOGRAPHS
     ======================================================= */

  portraits: {

    professional: {
      src: "/images/profile/headshot.png",

      alt: "Professional portrait of Drashti Mehta",
    },

    graduation: {
      src: "/images/profile/unt-graduation.jpg",

      alt: "Drashti Mehta at her master's graduation from the University of North Texas",
    },

  },


  /* =======================================================
     04. PROFESSIONAL RESUME

     Single downloadable resume containing professional,
     academic, research and technical qualifications.

     No separate academic CV.
     ======================================================= */

  documents: {

    resume: {
      title: "Professional Résumé",

      description:
        "Professional experience, research, education, technical skills and selected projects.",

      src: "/documents/resume/Drashti_Mehta_Resume.pdf",

      filename: "Drashti_Mehta_Resume.pdf",

      downloadLabel: "Download Résumé",

      format: "PDF",

      pages: 2,
    },

  },


  /* =======================================================
     05. ACADEMIC QUALIFICATIONS

     Used by the homepage, About section and academic
     journey components.

     These are website content, not separate documents.
     ======================================================= */

  education: {

    masters: {

      degree: "Master of Science",

      field: "Data Science",

      university: "University of North Texas",

      location: "Denton, Texas, United States",

      country: "United States",

      startDate: "August 2023",

      endDate: "May 2025",

      graduationYear: 2025,

      gpa: "3.666/4.00",

      coursework: [
        "Applied Machine Learning",
        "Advanced Models of Language",
        "Programming for Linguistics",
        "Research Methods",
        "Data Science I",
        "Data Modeling",
        "Data Harvesting, Storage and Retrieval",
        "Data Visualization",
      ],

    },

    bachelors: {

      degree: "Bachelor of Engineering",

      field: "Information Technology",

      university: "Gujarat Technological University",

      institution:
        "K. J. Institute of Engineering and Technology",

      location: "Gujarat, India",

      country: "India",

      startDate: "June 2018",

      endDate: "May 2022",

      graduationYear: 2022,

      gpa: "8.11/10",

      distinction: "First Class with Distinction",

      coursework: [
        "Artificial Intelligence",
        "Applied Machine Learning",
        "Computer Vision",
        "Information Retrieval",
        "Probability and Statistics",
        "Discrete Mathematics",
        "Data Structures",
        "Analysis and Design of Algorithms",
        "Data Warehousing and Mining",
        "Database Management Systems",
        "Object-Oriented Programming",
        "Computer Organization and Architecture",
        "Operating Systems and Virtualization",
        "Software Engineering",
      ],

    },

  },


  /* =======================================================
     06. RESEARCH INTERESTS
     ======================================================= */

  researchInterests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Natural Language Processing",
    "Large Language Models",
    "Retrieval-Augmented Generation",
    "Model Evaluation",
    "Factual Consistency",
    "Uncertainty Quantification",
    "Trustworthy AI",
    "Computational Neuroimaging",
    "Computer Vision",
    "Clinical NLP",
    "Biomedical Informatics",
    "Knowledge-Grounded AI",
  ],


  /* =======================================================
     07. INTERDISCIPLINARY INTELLIGENCE DOMAINS

     These identifiers are used throughout the existing
     Intelligence Constellation and expertise components.

     Preserve the identifiers when modifying content.
     ======================================================= */

  disciplines: [

    /* 01 — Data Science */

    {
      id: "data-science",

      label: "Data Science",

      color: "var(--accent)",

      description:
        "Statistical reasoning, predictive modeling and intelligent decision-making.",
    },


    /* 02 — Artificial Intelligence */

    {
      id: "artificial-intelligence",

      label: "AI & ML",

      color: "var(--dm-data-blue)",

      description:
        "Machine learning, natural language processing and applied artificial intelligence.",
    },


    /* 03 — Engineering */

    {
      id: "engineering",

      label: "Engineering",

      color: "var(--dm-data-green)",

      description:
        "Data pipelines, scalable systems and software engineering principles.",
    },


    /* 04 — Analytics */

    {
      id: "analytics",

      label: "Analytics",

      color: "var(--dm-jade)",

      description:
        "Business intelligence, experimentation and analytical decision support.",
    },


    /* 05 — Visualization */

    {
      id: "visualization",

      label: "Visualization",

      color: "var(--dm-data-purple)",

      description:
        "Communicating complex information through intuitive visual experiences.",
    },


    /* 06 — Scientific Research */

    {
      id: "research",

      label: "Research",

      color: "var(--accent-secondary)",

      description:
        "Scientific inquiry, model evaluation and evidence-driven experimentation.",
    },


    /* 07 — Strategy */

    {
      id: "strategy",

      label: "Strategy",

      color: "var(--dm-champagne)",

      description:
        "Business analysis, strategic planning and management consulting.",
    },


    /* 08 — Innovation */

    {
      id: "innovation",

      label: "Innovation",

      color: "var(--dm-data-coral)",

      description:
        "Entrepreneurial thinking and interdisciplinary problem-solving.",
    },

  ],

} as const;


/* =========================================================
   08. EXPORTED TYPES
   ========================================================= */

export type Discipline =
  (typeof identity.disciplines)[number];


export type DisciplineId =
  Discipline["id"];


export type ProfessionalRole =
  (typeof identity.professionalRoles)[number];


export type ResearchInterest =
  (typeof identity.researchInterests)[number];


export type Portrait =
  (typeof identity.portraits)[keyof typeof identity.portraits];


export type ProfessionalDocument =
  (typeof identity.documents)[keyof typeof identity.documents];


export type AcademicQualification =
  (typeof identity.education)[keyof typeof identity.education];


/* =========================================================
   END — CENTRALIZED PROFESSIONAL IDENTITY V2.1
   ========================================================= */