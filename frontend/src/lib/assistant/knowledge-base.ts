import { identity } from "@/config/identity";
import { projects } from "@/config/projects";
import { professionalExperience } from "@/config/experience";
import { researchStudies } from "@/config/research";
import { credentials } from "@/config/credentials";
import { laboratoryExperiments } from "@/config/laboratory";
import { contact } from "@/config/connect";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Portfolio Assistant Knowledge Base
   Version: 1.0

   Public portfolio content only.
   Deterministic lexical retrieval.
   Source-grounded response architecture.
   ========================================================= */


export type KnowledgeCategory =
  | "identity"
  | "education"
  | "expertise"
  | "experience"
  | "project"
  | "research"
  | "credential"
  | "laboratory"
  | "contact";


export type KnowledgeDocument = {

  id: string;

  title: string;

  category: KnowledgeCategory;

  content: string;

  keywords: readonly string[];

  href: string;

};


export type AssistantSource = {

  id: string;

  title: string;

  href: string;

  category: KnowledgeCategory;

};


export type AssistantResponse = {

  answer: string;

  sources: AssistantSource[];

  mode:
    | "ai"
    | "knowledge"
    | "conversation";

};

/* =========================================================
   01 — PUBLIC KNOWLEDGE COLLECTION
   ========================================================= */

export const knowledgeBase: readonly KnowledgeDocument[] = [

  /* Professional identity */

  {

    id: "professional-identity",

    title: "About Drashti Mehta",

    category: "identity",

    href: "/#about",

    keywords: [

      "drashti",
      "mehta",
      "about",
      "introduction",
      "background",
      "profile",
      "who",
      "summary",
      "qualifications",
      "data scientist",

    ],

    content: [

      `Name: ${identity.name}`,

      `Professional identity: ${identity.professionalHeadline}`,

      identity.positioning,

      `Professional roles: ${identity.professionalRoles.join(", ")}`,

      `Professional philosophy: ${identity.philosophy.join(", ")}`,

      `Research interests: ${identity.researchInterests.join(", ")}`,

    ].join("\n"),

  },


  /* Education */

  {

    id: "academic-education",

    title: "Academic Qualifications",

    category: "education",

    href: "/#about",

    keywords: [

      "education",
      "university",
      "degree",
      "masters",
      "bachelors",
      "unt",
      "gtu",
      "gpa",
      "academic",
      "coursework",
      "graduation",

    ],

    content: [

      `${identity.education.masters.degree} in ${identity.education.masters.field}`,

      identity.education.masters.university,

      `Period: ${identity.education.masters.startDate} to ${identity.education.masters.endDate}`,

      `GPA: ${identity.education.masters.gpa}`,

      `Coursework: ${identity.education.masters.coursework.join(", ")}`,

      `${identity.education.bachelors.degree} in ${identity.education.bachelors.field}`,

      identity.education.bachelors.university,

      `Period: ${identity.education.bachelors.startDate} to ${identity.education.bachelors.endDate}`,

      `CGPA: ${identity.education.bachelors.gpa}`,

      identity.education.bachelors.distinction,

      `Coursework: ${identity.education.bachelors.coursework.join(", ")}`,

    ].join("\n"),

  },


  /* Expertise */

  ...identity.disciplines.map(
    (discipline): KnowledgeDocument => ({

      id: `expertise-${discipline.id}`,

      title: discipline.label,

      category: "expertise",

      href: "/#expertise",

      keywords: [

        discipline.label,

        discipline.id,

        "skills",

        "expertise",

        "capabilities",

      ],

      content: discipline.description,

    })
  ),


  /* Professional experience */

  ...professionalExperience.map(
    (experience): KnowledgeDocument => ({

      id: `experience-${experience.id}`,

      title: `${experience.role} — ${experience.company}`,

      category: "experience",

      href: "/#work",

      keywords: [

        experience.company,

        experience.role,

        experience.category,

        "career",

        "experience",

        "employment",

        ...experience.technologies,

      ],

      content: [

        `Company: ${experience.company}`,

        `Role: ${experience.role}`,

        `Period: ${experience.period}`,

        experience.summary,

        "Responsibilities:",

        ...experience.responsibilities,

        "Technologies:",

        experience.technologies.join(", "),

        "Reported achievements:",

        ...experience.metrics.map(
          (metric) =>

            `${metric.value} ${metric.label}. ${metric.context}`

        ),

      ].join("\n"),

    })
  ),


  /* Technical projects */

  ...projects.map(
    (project): KnowledgeDocument => ({

      id: `project-${project.id}`,

      title: project.title,

      category: "project",

      href: "/#projects",

      keywords: [

        project.title,

        project.subtitle,

        project.category,

        project.id,

        "project",

        ...project.technologies,

      ],

      content: [

        project.subtitle,

        project.context,

        project.summary,

        `Problem: ${project.problem}`,

        "Methodology:",

        ...project.methodology,

        "Implementation:",

        ...project.implementation,

        "Outcomes:",

        ...project.outcomes,

        "Limitations:",

        ...project.limitations,

        "Technologies:",

        project.technologies.join(", "),

        "Project metrics:",

        ...(project.metrics ?? []).map(
          (metric) =>

            `${metric.value} ${metric.label}. ${metric.context}`

        ),

      ].join("\n"),

    })
  ),


  /* Scientific research */

  ...researchStudies.map(
    (study): KnowledgeDocument => ({

      id: `research-${study.id}`,

      title: study.title,

      category: "research",

      href: "/#research",

      keywords: [

        study.title,

        study.shortTitle,

        study.subtitle,

        "research",

        "science",

        ...study.models,

        ...study.methodologies,

      ],

      content: [

        `Research status: ${study.status}`,

        study.abstract,

        `Research question: ${study.question}`,

        "Objectives:",

        ...study.objectives,

        "Methods:",

        ...study.methodologies,

        "Models:",

        ...study.models,

        "Contributions:",

        ...study.contributions,

        "Findings:",

        ...study.findings,

        "Limitations:",

        ...study.limitations,

        "Future directions:",

        ...study.futureDirections,

      ].join("\n"),

    })
  ),


  /* Certifications and credentials */

  ...credentials.map(
    (credential): KnowledgeDocument => ({

      id: `credential-${credential.id}`,

      title: credential.title,

      category: "credential",

      href: "/#credentials",

      keywords: [

        credential.title,

        credential.issuer,

        "certificate",

        "certification",

        "credentials",

        ...credential.skills,

      ],

      content: [

        `Credential: ${credential.title}`,

        `Issuer: ${credential.issuer}`,

        `Category: ${credential.category}`,

        `Status: ${credential.status}`,

        credential.year
          ? `Year: ${credential.year}`
          : "",

        `Skills: ${credential.skills.join(", ")}`,

      ].filter(Boolean).join("\n"),

    })
  ),


  /* Interactive laboratories */

  ...laboratoryExperiments.map(
    (experiment): KnowledgeDocument => ({

      id: `laboratory-${experiment.id}`,

      title: experiment.title,

      category: "laboratory",

      href: "/#lab",

      keywords: [

        experiment.title,

        experiment.subtitle,

        "lab",

        "experiment",

        "simulation",

        ...experiment.concepts,

      ],

      content: [

        experiment.subtitle,

        experiment.description,

        `Availability: ${experiment.status}`,

        `Concepts: ${experiment.concepts.join(", ")}`,

      ].join("\n"),

    })
  ),


  /* Professional contact */

  {

    id: "professional-contact",

    title: "Contact and Collaboration",

    category: "contact",

    href: "/#connect",

    keywords: [

      "contact",
      "email",
      "meeting",
      "schedule",
      "connect",
      "collaboration",
      "github",
      "consulting",
      "appointment",

    ],

    content: [

      `Professional email: ${contact.email}`,

      `GitHub: ${contact.github}`,

      `Meeting: ${contact.meeting.title}`,

      `Duration: ${contact.meeting.duration}`,

      `Format: ${contact.meeting.format}`,

      `Scheduling URL: ${contact.meeting.href}`,

    ].join("\n"),

  },

];


/* =========================================================
   02 — QUERY NORMALIZATION
   ========================================================= */

const stopWords = new Set([

  "a",
  "an",
  "the",
  "is",
  "are",
  "was",
  "were",
  "of",
  "to",
  "for",
  "in",
  "on",
  "at",
  "and",
  "or",
  "with",
  "what",
  "how",
  "can",
  "could",
  "would",
  "does",
  "did",
  "her",
  "she",
  "you",
  "your",
  "me",
  "tell",
  "show",
  "please",
  "about",

]);


function tokenize(value: string): string[] {

  return value

    .toLowerCase()

    .split(/[^\p{L}\p{N}+#]+/u)

    .filter(
      (word) =>

        word.length > 1 &&

        !stopWords.has(word)

    );

}


/* =========================================================
   03 — KNOWLEDGE RETRIEVAL
   ========================================================= */

export function retrieveKnowledge(

  query: string,

  limit = 5,

): KnowledgeDocument[] {

  const normalizedQuery =
    query.trim().toLowerCase();

  const terms =
    [...new Set(tokenize(query))];

  if (terms.length === 0) {

    return [];

  }

  return knowledgeBase

    .map((document) => {

      const titleTerms =
        new Set(tokenize(document.title));

      const keywordTerms =
        new Set(
          tokenize(
            document.keywords.join(" ")
          )
        );

      const contentTerms =
        new Set(tokenize(document.content));

      let relevance = 0;

      for (const term of terms) {

        if (titleTerms.has(term)) {

          relevance += 8;

        }

        if (keywordTerms.has(term)) {

          relevance += 5;

        }

        if (contentTerms.has(term)) {

          relevance += 2;

        }

      }

      if (

        normalizedQuery.includes(
          document.title.toLowerCase()
        )

      ) {

        relevance += 12;

      }

      return {

        document,

        relevance,

      };

    })

    .filter(
      (entry) => entry.relevance > 0
    )

    .sort(

      (first, second) =>

        second.relevance -
        first.relevance

    )

    .slice(
      0,
      Math.min(Math.max(limit, 1), 8)
    )

    .map(
      (entry) => entry.document
    );

}


/* =========================================================
   04 — SOURCE UTILITIES
   ========================================================= */

export function getSources(

  documents: readonly KnowledgeDocument[],

): AssistantSource[] {

  return documents.map(
    (document) => ({

      id: document.id,

      title: document.title,

      href: document.href,

      category: document.category,

    })
  );

}


/* =========================================================
   05 — LOCAL KNOWLEDGE FALLBACK

   This is deterministic information retrieval.
   It is not represented as generative AI.
   ========================================================= */

export function createKnowledgeResponse(

  documents: readonly KnowledgeDocument[],

): AssistantResponse {

  if (documents.length === 0) {

    return {

      answer:
        "I could not find enough relevant information in Drashti's public portfolio to answer that question. You can ask about her experience, education, projects, research, credentials or professional collaboration.",

      sources: [],

      mode: "knowledge",

    };

  }

  const selected =
    documents.slice(0, 2);

  return {

    answer: selected.map(
      (document) =>

        `${document.title}\n\n${document.content
          .split("\n")
          .slice(0, 8)
          .join("\n")}`

    ).join("\n\n"),

    sources: getSources(selected),

    mode: "knowledge",

  };

}
