/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Perspectives & Editorial Configuration
   Version: 1.0
   ========================================================= */

export type PerspectiveCategory =
  | "AI & Technology"
  | "Data Science"
  | "Scientific Research"
  | "Business Strategy"
  | "Innovation"
  | "Human Perspectives";

export type EditorialArtworkType =
  | "transformation"
  | "questions"
  | "evaluation"
  | "decisions"
  | "innovation"
  | "human";

export type ArticleSection = {
  heading: string;
  paragraphs: readonly string[];
};

export type PerspectiveArticle = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: PerspectiveCategory;
  excerpt: string;
  artwork: EditorialArtworkType;
  color: string;
  featured: boolean;
  tags: readonly string[];
  introduction: readonly string[];
  sections: readonly ArticleSection[];
  conclusion: readonly string[];
  publicationDate?: string;
  externalPublication?: {
    platform: string;
    href: string;
  };
};


/* =========================================================
   01 — EDITORIAL IDENTITY
   ========================================================= */

export const editorialIdentity = {

  name: "Perspectives",

  headline: "Beyond the Algorithm",

  author: "Drashti Mehta",

  description:
    "Exploring the intersections of intelligence, science, technology, business and human curiosity.",

  philosophy:
    "Ideas become meaningful when they change the way we understand the world.",

} as const;


/* =========================================================
   02 — EDITORIAL CATEGORIES
   ========================================================= */

export const perspectiveCategories = [

  "All Perspectives",

  "AI & Technology",

  "Data Science",

  "Scientific Research",

  "Business Strategy",

  "Innovation",

  "Human Perspectives",

] as const;

export type PerspectiveFilter =
  typeof perspectiveCategories[number];


/* =========================================================
   03 — EDITORIAL COLLECTION
   ========================================================= */

export const perspectiveArticles:
  readonly PerspectiveArticle[] = [

  /* =======================================================
     ARTICLE 01 — AI TRANSFORMATION
     ======================================================= */

  {
    id: "ai-transformation-beyond-technology",

    index: "01",

    title:
      "AI transformation is a strategy problem, not just a technology problem.",

    subtitle:
      "Why intelligence initiatives must begin with organizational decisions.",

    category: "AI & Technology",

    excerpt:
      "Successful artificial intelligence initiatives require more than powerful models. They require clarity about decisions, organizational readiness, measurable outcomes and the people who will use them.",

    artwork: "transformation",

    color: "var(--accent)",

    featured: true,

    tags: [
      "Artificial Intelligence",
      "Digital Transformation",
      "Technology Strategy",
      "Decision Intelligence",
    ],

    introduction: [

      "Artificial intelligence is often discussed through the language of models, capabilities and technical breakthroughs. Yet the most important question for an organization is rarely which model it should adopt. It is which problem deserves to be solved.",

      "A technically impressive system can deliver limited value when it is disconnected from the decisions, workflows and people it is intended to support.",

    ],

    sections: [

      {
        heading:
          "Begin with the decision, not the model",

        paragraphs: [

          "An intelligence initiative should begin by identifying the decision that needs to improve. This creates a practical foundation for defining the problem, evaluating available information and selecting an appropriate technical approach.",

          "The solution may involve a language model, a predictive model, a rules-based system or a simpler analytical workflow. Complexity is not inherently a measure of value.",

        ],
      },

      {
        heading:
          "Data readiness is organizational readiness",

        paragraphs: [

          "Reliable artificial intelligence depends on reliable information. Inconsistent definitions, incomplete records and unclear ownership can limit the effectiveness of even sophisticated systems.",

          "Organizations must consider data quality, governance, access, accountability and the operational environment in which an intelligent system will function.",

        ],
      },

      {
        heading:
          "Measure outcomes rather than capabilities",

        paragraphs: [

          "Technical metrics are necessary, but they should be connected to meaningful outcomes. A model's accuracy becomes more useful when its implications for decision quality, operational efficiency or customer experience are understood.",

          "Evaluation must also include reliability, uncertainty, failure cases and the costs associated with incorrect decisions.",

        ],
      },

      {
        heading:
          "Human judgment remains essential",

        paragraphs: [

          "Artificial intelligence changes how people work, but it does not remove the need for human understanding. Adoption depends on trust, usability, appropriate oversight and a shared understanding of a system's limitations.",

          "The objective should be to strengthen human and organizational capabilities, rather than introduce automation without a clear purpose.",

        ],
      },

    ],

    conclusion: [

      "The most meaningful transformation begins with a well-defined problem, develops through thoughtful implementation and succeeds when intelligence becomes useful in practice.",

      "Technology provides the capability. Strategy determines where that capability creates value.",

    ],
  },


  /* =======================================================
     ARTICLE 02 — STATISTICAL THINKING
     ======================================================= */

  {
    id: "the-art-of-asking-better-questions",

    index: "02",

    title:
      "The art of asking better questions.",

    subtitle:
      "Why meaningful analysis begins before the first line of code.",

    category: "Data Science",

    excerpt:
      "Data science is not simply the application of algorithms. It is a disciplined process of questioning, investigating assumptions and transforming uncertainty into useful understanding.",

    artwork: "questions",

    color: "var(--dm-jade)",

    featured: false,

    tags: [
      "Data Science",
      "Statistical Thinking",
      "Exploratory Analysis",
      "Problem Framing",
    ],

    introduction: [

      "A dataset can contain thousands of observations and hundreds of variables, yet the usefulness of an analysis still depends on the quality of the question being asked.",

      "Before selecting an algorithm or creating a visualization, it is worth understanding what the analysis is intended to explain, predict or support.",

    ],

    sections: [

      {
        heading:
          "Define what understanding means",

        paragraphs: [

          "Different analytical questions require different approaches. Describing a pattern is not the same as predicting a future outcome, and identifying an association is not the same as establishing causality.",

          "A clearly defined question helps determine what evidence is needed and what conclusions can reasonably be drawn.",

        ],
      },

      {
        heading:
          "Investigate the data before trusting it",

        paragraphs: [

          "Missing observations, measurement errors, sampling bias and inconsistent definitions can fundamentally change the interpretation of an analysis.",

          "Exploratory data analysis is therefore not merely a preparatory task. It is an opportunity to understand the process through which the available information was generated.",

        ],
      },

      {
        heading:
          "Treat uncertainty as information",

        paragraphs: [

          "Statistical estimates are influenced by sampling variability, assumptions and limitations. Communicating uncertainty is part of communicating the result itself.",

          "An analytical conclusion becomes more trustworthy when its boundaries are visible rather than hidden behind a single numerical estimate.",

        ],
      },

    ],

    conclusion: [

      "Algorithms help us investigate questions, but they cannot determine whether we are asking the right ones.",

      "The art of data science begins with curiosity and becomes valuable through disciplined reasoning.",

    ],
  },


  /* =======================================================
     ARTICLE 03 — SCIENTIFIC EVALUATION
     ======================================================= */

  {
    id: "beyond-benchmark-scores",

    index: "03",

    title:
      "Beyond benchmark scores: what does intelligent performance really mean?",

    subtitle:
      "Exploring the limitations of evaluating language models through isolated metrics.",

    category: "Scientific Research",

    excerpt:
      "A high evaluation score does not automatically establish that an intelligent system is reliable, factually accurate or useful. Meaningful evaluation requires multiple dimensions and careful interpretation.",

    artwork: "evaluation",

    color: "var(--dm-data-blue)",

    featured: false,

    tags: [
      "Large Language Models",
      "Model Evaluation",
      "Clinical AI",
      "Research Methodology",
    ],

    introduction: [

      "Language models can generate responses that appear coherent, fluent and convincing. However, fluency alone does not establish factual accuracy or practical usefulness.",

      "Evaluating generated language becomes especially challenging when a response must preserve important information while remaining understandable and contextually appropriate.",

    ],

    sections: [

      {
        heading:
          "Evaluation is multidimensional",

        paragraphs: [

          "A response may be readable but incomplete. It may contain relevant information alongside unsupported claims. It may reproduce important terminology without preserving the relationships between concepts.",

          "Evaluation frameworks should consider dimensions such as factual consistency, completeness, readability and usefulness rather than relying on a single aggregated score.",

        ],
      },

      {
        heading:
          "Automated metrics have limitations",

        paragraphs: [

          "Reference-based metrics can help quantify similarities between generated and expected responses. However, lexical overlap is not equivalent to semantic equivalence or factual correctness.",

          "Model-based evaluation can introduce another perspective, but its judgments also depend on prompting, rubric design, model reliability and potential biases.",

        ],
      },

      {
        heading:
          "Disagreement is worth investigating",

        paragraphs: [

          "When quantitative metrics and qualitative observations disagree, the discrepancy should not automatically be dismissed as noise.",

          "It may reveal weaknesses in the evaluation design, limitations in the scoring framework or important differences in how a model constructs its responses.",

        ],
      },

      {
        heading:
          "Research requires transparent boundaries",

        paragraphs: [

          "An experimental evaluation should document its dataset, assumptions, methodology and limitations. Findings obtained from a small or specialized dataset should not be generalized without additional evidence.",

          "In high-stakes domains such as healthcare, exploratory model evaluation is not a substitute for appropriate clinical validation and professional oversight.",

        ],
      },

    ],

    conclusion: [

      "Meaningful evaluation is not simply about determining which model receives the highest score.",

      "It is about understanding what the score represents, where it fails and whether the evaluation supports the decisions being made.",

    ],
  },


  /* =======================================================
     ARTICLE 04 — BUSINESS STRATEGY
     ======================================================= */

  {
    id: "from-dashboards-to-decisions",

    index: "04",

    title:
      "From dashboards to decisions.",

    subtitle:
      "Bridging the distance between business intelligence and meaningful action.",

    category: "Business Strategy",

    excerpt:
      "A dashboard becomes valuable when it helps someone understand what is happening, why it matters and what decisions deserve attention.",

    artwork: "decisions",

    color: "var(--dm-champagne)",

    featured: false,

    tags: [
      "Business Intelligence",
      "Analytics Strategy",
      "Data Visualization",
      "Decision Support",
    ],

    introduction: [

      "Organizations often invest considerable effort in collecting data, developing reports and building analytical dashboards. Yet the existence of information does not guarantee that it will influence a decision.",

      "Effective business intelligence requires a connection between measurement, interpretation and action.",

    ],

    sections: [

      {
        heading:
          "Begin with the audience",

        paragraphs: [

          "A dashboard intended for an operational team may need different information from one designed for executive leadership. The appropriate level of detail depends on the decisions each audience makes.",

          "Designing around the audience helps distinguish essential information from additional context.",

        ],
      },

      {
        heading:
          "Make metrics meaningful",

        paragraphs: [

          "A useful performance indicator should have a clear definition, a reliable source and a meaningful relationship to an organizational objective.",

          "Comparisons, historical context and appropriate benchmarks can help a reader understand whether an observed change deserves further investigation.",

        ],
      },

      {
        heading:
          "Visualization is a form of reasoning",

        paragraphs: [

          "Visual design influences how information is interpreted. Appropriate scales, clear labels and thoughtful comparisons help communicate findings accurately.",

          "The objective is not to maximize visual complexity. It is to make important relationships easier to understand without concealing relevant uncertainty.",

        ],
      },

    ],

    conclusion: [

      "The success of business intelligence should ultimately be considered in terms of the understanding and decisions it supports.",

      "A beautiful dashboard is useful when it also makes the next question clearer.",

    ],
  },


  /* =======================================================
     ARTICLE 05 — INNOVATION
     ======================================================= */

  {
    id: "innovation-at-the-intersections",

    index: "05",

    title:
      "Innovation lives at the intersections.",

    subtitle:
      "Why interdisciplinary thinking creates new possibilities.",

    category: "Innovation",

    excerpt:
      "Meaningful innovation often emerges when ideas from different disciplines are connected to solve problems that cannot be understood through a single perspective.",

    artwork: "innovation",

    color: "var(--dm-data-purple)",

    featured: false,

    tags: [
      "Innovation",
      "Entrepreneurship",
      "Interdisciplinary Thinking",
      "Product Intelligence",
    ],

    introduction: [

      "Scientific discovery, technological development and business innovation are frequently treated as separate activities. In practice, their boundaries are often interconnected.",

      "A research insight can inspire a product concept. An operational challenge can motivate a new analytical method. A technological capability can change how a familiar problem is approached.",

    ],

    sections: [

      {
        heading:
          "Connect different ways of thinking",

        paragraphs: [

          "Researchers emphasize evidence and explanation. Engineers focus on feasibility and reliability. Business teams consider adoption, value and operational constraints.",

          "These perspectives become especially powerful when they inform one another throughout the problem-solving process.",

        ],
      },

      {
        heading:
          "Turn curiosity into experiments",

        paragraphs: [

          "An innovative idea does not need to begin with a complete solution. Small experiments can help evaluate assumptions before larger commitments are made.",

          "Prototypes, analytical models and user feedback create opportunities to learn whether an idea addresses a meaningful problem.",

        ],
      },

      {
        heading:
          "Consider the consequences of implementation",

        paragraphs: [

          "A technically feasible product is not necessarily desirable or responsible. Innovation should also consider usability, accessibility, social consequences and long-term sustainability.",

          "These considerations should inform development rather than being treated as concerns that arise only after deployment.",

        ],
      },

    ],

    conclusion: [

      "Innovation is not limited to the invention of new technology. It can also emerge from a new connection between existing ideas.",

      "Interdisciplinary curiosity creates opportunities to discover those connections.",

    ],
  },


  /* =======================================================
     ARTICLE 06 — HUMAN PERSPECTIVES
     ======================================================= */

  {
    id: "remaining-human-in-an-intelligent-world",

    index: "06",

    title:
      "Remaining human in an increasingly intelligent world.",

    subtitle:
      "Curiosity, creativity and meaning in the age of artificial intelligence.",

    category: "Human Perspectives",

    excerpt:
      "As intelligent technologies become part of everyday life, human curiosity, creativity, empathy and judgment remain essential to deciding how those technologies should be used.",

    artwork: "human",

    color: "var(--dm-data-coral)",

    featured: false,

    tags: [
      "Technology & Society",
      "Human Intelligence",
      "Creativity",
      "Responsible AI",
    ],

    introduction: [

      "Artificial intelligence invites us to reconsider familiar ideas about knowledge, creativity and work. It also raises a more personal question: what does it mean to remain human in an environment increasingly shaped by intelligent systems?",

      "Technology can expand what we are capable of doing, but capability alone does not determine what is worth doing.",

    ],

    sections: [

      {
        heading:
          "Curiosity extends beyond efficiency",

        paragraphs: [

          "Not every question exists because it needs an immediate answer. Curiosity can lead to exploration, reflection and unexpected discoveries.",

          "Intelligent systems may support this process, but the interests, values and intentions behind the questions remain important.",

        ],
      },

      {
        heading:
          "Creativity involves interpretation",

        paragraphs: [

          "Creative work often connects experiences, ideas and emotions in unexpected ways. Technology can introduce new tools and possibilities for expressing those connections.",

          "The meaning of creative work, however, also depends on the context in which it is produced and experienced.",

        ],
      },

      {
        heading:
          "Build technology around human needs",

        paragraphs: [

          "Responsible technological development requires attention to the people affected by a system, including those who may not be represented in its design process.",

          "Empathy, accountability and thoughtful judgment should remain central when determining how intelligent technologies are introduced into society.",

        ],
      },

    ],

    conclusion: [

      "The future of intelligence is not solely a technological question. It is also a question about the kind of world we want to create.",

      "Technology becomes most meaningful when it helps people understand, express and realize possibilities that matter to them.",

    ],
  },

];


/* =========================================================
   04 — EDITORIAL UTILITIES
   ========================================================= */

export function calculateReadingTime(
  article: PerspectiveArticle
): number {

  const content = [

    article.title,

    article.subtitle,

    ...article.introduction,

    ...article.sections.flatMap((section) => [

      section.heading,

      ...section.paragraphs,

    ]),

    ...article.conclusion,

  ].join(" ");

  const wordCount = content
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .length;

  const wordsPerMinute = 220;

  return Math.max(
    1,
    Math.ceil(wordCount / wordsPerMinute)
  );

}

export function filterPerspectives(
  category: PerspectiveFilter
): readonly PerspectiveArticle[] {

  if (category === "All Perspectives") {
    return perspectiveArticles;
  }

  return perspectiveArticles.filter(
    (article) => article.category === category
  );

}


/* =========================================================
   END — PERSPECTIVES & EDITORIAL CONFIGURATION
   ========================================================= */