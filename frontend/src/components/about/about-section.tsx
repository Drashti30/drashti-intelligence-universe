import Image from "next/image";

import { identity } from "@/config/identity";

import CredentialsSection
  from "@/components/credentials/credentials-section";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   About & Academic Journey
   Version: 1.1
   ========================================================= */

/* =========================================================
   ACADEMIC JOURNEY
   ========================================================= */

const academicJourney = [
  {
    id: "masters",

    degree: "Master of Science",

    field: "Data Science",

    university: "University of North Texas",

    location: "Denton, Texas, United States",

    period: "2023 – 2025",

    description:
      "Advanced interdisciplinary education connecting statistical reasoning, machine learning, artificial intelligence and computational research.",

    subjects: [
      "Machine Learning",
      "Artificial Intelligence",
      "Statistical Analysis",
      "Big Data",
      "Natural Language Processing",
      "Scientific Research",
    ],
  },

  {
    id: "bachelors",

    degree: "Bachelor of Engineering",

    field: "Information Technology",

    university: "Gujarat Technological University",

    location: "Gujarat, India",

    period: "2018 – 2022",

    description:
      "A technical foundation in computing, software engineering, information systems and structured problem-solving.",

    subjects: [
      "Programming",
      "Database Systems",
      "Software Engineering",
      "Data Structures",
      "Algorithms",
      "Web Development",
    ],
  },
] as const;

/* =========================================================
   PROFESSIONAL PRINCIPLES
   ========================================================= */

const principles = [
  {
    number: "01",

    title: "Intellectual curiosity",

    description:
      "Continuously questioning assumptions, exploring new ideas and understanding the reasoning behind complex systems.",
  },

  {
    number: "02",

    title: "Evidence before conclusions",

    description:
      "Grounding decisions in reliable data, scientific methodology and thoughtful evaluation.",
  },

  {
    number: "03",

    title: "Interdisciplinary thinking",

    description:
      "Connecting technology, science and business strategy to approach problems from multiple perspectives.",
  },

  {
    number: "04",

    title: "Meaningful impact",

    description:
      "Transforming analytical understanding into practical solutions that support better decisions.",
  },
] as const;

/* =========================================================
   MAIN ABOUT SECTION
   ========================================================= */

export default function AboutSection() {
  return (
    <section
      id="about"
      className="dm-about"
      aria-labelledby="about-heading"
    >

      {/* =================================================
          SECTION INTRODUCTION
          ================================================= */}

      <div className="dm-about-topline">

        <p className="dm-eyebrow">
          08 / The Intelligence Universe
        </p>

        <p className="dm-eyebrow">
          Identity &amp; Academic Journey
        </p>

      </div>

      <div className="dm-about-heading-group">

        <h2 id="about-heading">
          The person behind
          <span> the intelligence.</span>
        </h2>

        <p className="dm-lead">
          A journey shaped by curiosity,
          continuous learning and the belief
          that intelligence becomes meaningful
          when it creates impact.
        </p>

      </div>

      {/* =================================================
          PERSONAL INTRODUCTION
          ================================================= */}

      <div className="dm-about-grid">

        <div className="dm-about-story">

          <p className="dm-eyebrow">
            Who I am
          </p>

          <h3>
            Hello, I&apos;m {identity.name}.
          </h3>

          <p>
            I am a data scientist with an
            interdisciplinary background spanning
            artificial intelligence, machine learning,
            analytics, engineering, research
            and business strategy.
          </p>

          <p>
            My professional journey has taken me
            from India to the United States,
            connecting technical education with
            practical industry experience and
            scientific inquiry.
          </p>

          <p>
            I enjoy understanding complex problems,
            identifying meaningful patterns and
            developing evidence-driven solutions
            that bridge the gap between
            computational intelligence and
            real-world decision-making.
          </p>

          <p>
            I approach data science not simply as
            a collection of tools, but as a way
            of thinking — combining curiosity,
            analytical rigor, creativity and
            continuous learning.
          </p>

          {/* Geographic journey */}

          <div className="dm-about-geography">

            <div>

              <span className="dm-eyebrow">
                Where it began
              </span>

              <strong>
                India
              </strong>

            </div>

            <span
              className="dm-about-geography-line"
              aria-hidden="true"
            />

            <div>

              <span className="dm-eyebrow">
                Where it evolved
              </span>

              <strong>
                United States
              </strong>

            </div>

          </div>

        </div>

        {/* =================================================
            GRADUATION PHOTOGRAPH
            ================================================= */}

        <figure className="dm-about-portrait">

          <div className="dm-about-portrait-frame">

            <Image
              src={identity.portraits.graduation.src}
              alt={identity.portraits.graduation.alt}
              fill
              sizes="(max-width: 768px) 90vw, 440px"
              className="dm-about-portrait-image"
            />

          </div>

          <figcaption>

            <p className="dm-eyebrow">
              Class of 2025
            </p>

            <strong>
              University of North Texas
            </strong>

            <span>
              Master of Science in Data Science
            </span>

          </figcaption>

        </figure>

      </div>

      {/* =================================================
          ACADEMIC JOURNEY
          ================================================= */}

      <div className="dm-academic-journey">

        <p className="dm-eyebrow">
          Academic foundations
        </p>

        <h3 className="dm-about-subheading">
          Education across boundaries.
        </h3>

        <div className="dm-academic-grid">

          {academicJourney.map((education) => (

            <article
              key={education.id}
              className="dm-academic-card"
            >

              <div className="dm-academic-card-top">

                <span className="dm-eyebrow">
                  {education.period}
                </span>

                <span className="dm-academic-indicator">
                  {education.id === "masters"
                    ? "MS"
                    : "BE"}
                </span>

              </div>

              <p className="dm-academic-degree">
                {education.degree}
              </p>

              <h4>
                {education.field}
              </h4>

              <strong>
                {education.university}
              </strong>

              <p className="dm-academic-location">
                {education.location}
              </p>

              <p className="dm-academic-description">
                {education.description}
              </p>

              <div className="dm-academic-subjects">

                {education.subjects.map((subject) => (

                  <span key={subject}>
                    {subject}
                  </span>

                ))}

              </div>

            </article>

          ))}

        </div>

      </div>

      {/* =================================================
          CERTIFICATIONS & PROFESSIONAL CREDENTIALS

          Integrated Credentials Component
          ================================================= */}

      <CredentialsSection />

      {/* =================================================
          PROFESSIONAL PRINCIPLES
          ================================================= */}

      <div className="dm-about-principles">

        <p className="dm-eyebrow">
          Professional principles
        </p>

        <h3 className="dm-about-subheading">
          How I think.
        </h3>

        <div className="dm-principles-grid">

          {principles.map((principle) => (

            <article
              key={principle.number}
              className="dm-principle-card"
            >

              <span className="dm-eyebrow">
                {principle.number}
              </span>

              <h4>
                {principle.title}
              </h4>

              <p>
                {principle.description}
              </p>

            </article>

          ))}

        </div>

      </div>

      {/* =================================================
          CLOSING PROFESSIONAL PHILOSOPHY
          ================================================= */}

      <div className="dm-about-philosophy">

        <p className="dm-eyebrow">
          My professional philosophy
        </p>

        <p className="dm-about-philosophy-statement">

          Understand.

          <br />

          Analyze.

          <br />

          <span>
            Activate.
          </span>

        </p>

      </div>

    </section>
  );
}

/* =========================================================
   END — ABOUT & ACADEMIC JOURNEY V1.1
   ========================================================= */