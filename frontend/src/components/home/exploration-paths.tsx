import ResumeDownload from "@/components/documents/resume-download";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Professional Exploration Paths
   Version: 1.0

   Audience-focused navigation:
   Career, Technical Work, Research and Intelligence.

   Understand. Analyze. Activate.
   ========================================================= */


/* =========================================================
   01 — TYPE DEFINITIONS
   ========================================================= */

type ExplorationIconName =
  | "career"
  | "technical"
  | "research"
  | "intelligence";


type ExplorationPath = {

  index: string;

  title: string;

  description: string;

  href: string;

  icon: ExplorationIconName;

  color: string;

  topics: readonly string[];

};


/* =========================================================
   02 — EXPLORATION CONFIGURATION
   ========================================================= */

const explorationPaths: readonly ExplorationPath[] = [

  {

    index: "01",

    title: "Career & Experience",

    description:
      "Discover my professional journey, responsibilities and measurable contributions.",

    href: "#work",

    icon: "career",

    color: "var(--accent)",

    topics: [

      "Experience",

      "Achievements",

      "Business Impact",

    ],

  },

  {

    index: "02",

    title: "Technical Portfolio",

    description:
      "Explore applied projects, analytical methodologies and technical implementations.",

    href: "#projects",

    icon: "technical",

    color: "var(--dm-data-blue)",

    topics: [

      "Projects",

      "Engineering",

      "GitHub",

    ],

  },

  {

    index: "03",

    title: "Scientific Research",

    description:
      "Investigate research questions, experimental evidence and scientific methodology.",

    href: "#research",

    icon: "research",

    color: "var(--dm-data-purple)",

    topics: [

      "Research",

      "Evaluation",

      "Academia",

    ],

  },

  {

    index: "04",

    title: "Interactive Intelligence",

    description:
      "Experiment with computational models and explore the mathematics behind intelligent systems.",

    href: "#lab",

    icon: "intelligence",

    color: "var(--dm-jade)",

    topics: [

      "Experiments",

      "Simulations",

      "Discovery",

    ],

  },

];


/* =========================================================
   03 — EXPLORATION ICONS
   ========================================================= */

function ExplorationIcon({
  name,
}: {
  name: ExplorationIconName;
}) {

  const icons = {

    career: (

      <>

        <rect
          x="3"
          y="7"
          width="18"
          height="14"
          rx="2"
        />

        <path d="M8 7V5A2 2 0 0 1 10 3H14A2 2 0 0 1 16 5V7" />

        <path d="M3 12H21" />

        <path d="M10 12V15H14V12" />

      </>

    ),

    technical: (

      <>

        <path d="M8 6L2 12L8 18" />

        <path d="M16 6L22 12L16 18" />

        <path d="M14 3L10 21" />

      </>

    ),

    research: (

      <>

        <path d="M9 3H15" />

        <path d="M10 3V10L4 19A2 2 0 0 0 6 22H18A2 2 0 0 0 20 19L14 10V3" />

        <path d="M7 15H17" />

        <circle
          cx="10"
          cy="18"
          r="0.8"
        />

      </>

    ),

    intelligence: (

      <>

        <circle cx="12" cy="12" r="3" />

        <circle cx="12" cy="3" r="1.5" />

        <circle cx="21" cy="12" r="1.5" />

        <circle cx="12" cy="21" r="1.5" />

        <circle cx="3" cy="12" r="1.5" />

        <path d="M12 4.5V9" />

        <path d="M15 12H19.5" />

        <path d="M12 15V19.5" />

        <path d="M4.5 12H9" />

        <path d="M5.5 5.5L9.8 9.8" />

        <path d="M18.5 5.5L14.2 9.8" />

        <path d="M5.5 18.5L9.8 14.2" />

        <path d="M18.5 18.5L14.2 14.2" />

      </>

    ),

  };

  return (

    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >

      {icons[name]}

    </svg>

  );

}


/* =========================================================
   04 — NAVIGATION ARROW
   ========================================================= */

function ArrowIcon() {

  return (

    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >

      <path d="M7 17L17 7" />

      <path d="M7 7H17V17" />

    </svg>

  );

}


/* =========================================================
   05 — DOCUMENT ICON
   ========================================================= */

function DocumentIcon() {

  return (

    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >

      <path d="M6 2H14L20 8V22H6Z" />

      <path d="M14 2V8H20" />

      <path d="M9 12H17" />

      <path d="M9 16H17" />

    </svg>

  );

}


/* =========================================================
   06 — MAIN EXPLORATION COMPONENT
   ========================================================= */

export default function ExplorationPaths() {

  return (

    <section
      id="explore"
      className="dm-exploration"
      aria-labelledby="exploration-heading"
    >

      {/* =================================================
          EDITORIAL INTRODUCTION
          ================================================= */}

      <header className="dm-exploration-header">

        <div>

          <p className="dm-eyebrow">

            Your exploration / Four perspectives

          </p>

          <h2 id="exploration-heading">

            Explore your

            <span>{" way."}</span>

          </h2>

        </div>

        <p className="dm-exploration-introduction">

          Different interests. One connected professional
          universe. Choose the experience most relevant
          to you.

        </p>

      </header>


      {/* =================================================
          PROFESSIONAL NAVIGATION PATHS
          ================================================= */}

      <nav
        className="dm-exploration-grid"
        aria-label="Professional exploration paths"
      >

        {explorationPaths.map((path) => (

          <a
            key={path.index}
            href={path.href}
            className="dm-exploration-card"
          >

            <div className="dm-exploration-card-top">

              <span
                className="dm-exploration-icon"
                style={{ color: path.color }}
              >

                <ExplorationIcon name={path.icon} />

              </span>

              <span className="dm-exploration-index">

                {path.index}

              </span>

            </div>

            <h3>

              {path.title}

            </h3>

            <p>

              {path.description}

            </p>

            <div className="dm-exploration-card-footer">

              <span>

                {path.topics.join(" · ")}

              </span>

              <ArrowIcon />

            </div>

          </a>

        ))}

      </nav>


      {/* =================================================
          DIRECT RECRUITER ACTIONS
          ================================================= */}

      <div className="dm-exploration-actions">

        <div className="dm-exploration-resume">

          <span className="dm-exploration-resume-icon">

            <DocumentIcon />

          </span>

          <div>

            <strong>

              Professional Résumé

            </strong>

            <p>

              Experience, education and technical capabilities.

            </p>

          </div>

        </div>

        <div className="dm-exploration-action-links">

          <ResumeDownload variant="primary" />

          <a
            href="#connect"
            className="dm-button dm-button-secondary"
          >

            Get in touch

            <ArrowIcon />

          </a>

        </div>

      </div>

    </section>

  );

}


/* =========================================================
   END — PROFESSIONAL EXPLORATION PATHS V1.0

   Audience-focused professional discovery.

   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Understand. Analyze. Activate.
   ========================================================= */