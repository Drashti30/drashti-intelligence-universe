import {
  contact,
  collaborationAreas,
  consultingCapabilities,
  professionalApproach,
  contactChannels,
  type CollaborationIcon,
  type ContactChannel,
} from "@/config/connect";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Professional Connection Experience
   Version: 1.0
   ========================================================= */

type SymbolName =
  | CollaborationIcon
  | ContactChannel["icon"]
  | "arrow";


/* =========================================================
   01 — SVG SYMBOL SYSTEM
   ========================================================= */

function ConnectSymbol({
  name,
  size = 24,
}: {
  name: SymbolName;
  size?: number;
}) {

  const symbols = {

    career: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V4h8v3" />
        <path d="M3 12h18" />
        <path d="M10 12v3h4v-3" />
      </>
    ),

    consulting: (
      <>
        <path d="M3 3v18h18" />
        <path d="m6 15 5-5 4 3 6-7" />
        <path d="M16 6h5v5" />
      </>
    ),

    research: (
      <>
        <path d="M9 3h6" />
        <path d="M10 3v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3" />
        <path d="M7 15h10" />
        <circle cx="12" cy="17" r="1" />
      </>
    ),

    innovation: (
      <>
        <path d="M9 18h6M10 22h4" />
        <path d="M8 15a7 7 0 1 1 8 0l-1 3H9Z" />
        <path d="M12 1v2" />
      </>
    ),

    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 7 9-7" />
      </>
    ),

    github: (
      <>
        <circle cx="7" cy="5" r="2" />
        <circle cx="7" cy="19" r="2" />
        <circle cx="17" cy="7" r="2" />
        <path d="M7 7v10" />
        <path d="M17 9c0 5-10 2-10 8" />
      </>
    ),

    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18" />
        <path d="M8 14h2M14 14h2M8 17h2" />
      </>
    ),

    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7 10v7M7 7v.1" />
        <path d="M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
      </>
    ),

    arrow: (
      <>
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </>
    ),

  };

  return (

    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >

      {symbols[name]}

    </svg>

  );

}


/* =========================================================
   02 — CONNECTION CONSTELLATION
   ========================================================= */

function ConnectionConstellation() {

  const nodes = [

    {
      label: "Science",
      x: 100,
      y: 76,
      color: "var(--dm-data-blue)",
    },

    {
      label: "Technology",
      x: 540,
      y: 76,
      color: "var(--dm-data-purple)",
    },

    {
      label: "Strategy",
      x: 100,
      y: 244,
      color: "var(--accent)",
    },

    {
      label: "Innovation",
      x: 540,
      y: 244,
      color: "var(--dm-jade)",
    },

  ];

  return (

    <div className="dm-connect-constellation">

      <svg
        viewBox="0 0 640 320"
        className="dm-connect-constellation-svg"
        aria-hidden="true"
        focusable="false"
      >

        <defs>

          <radialGradient
            id="dm-connect-glow"
          >

            <stop
              offset="0%"
              stopColor="var(--accent)"
              stopOpacity="0.13"
            />

            <stop
              offset="100%"
              stopColor="var(--accent)"
              stopOpacity="0"
            />

          </radialGradient>

        </defs>


        <circle
          cx="320"
          cy="160"
          r="150"
          fill="url(#dm-connect-glow)"
        />


        {/* Orbital geometry */}

        <g className="dm-connect-orbits">

          {[68, 95, 125].map((radius, index) => (

            <circle
              key={radius}
              cx="320"
              cy="160"
              r={radius}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="0.8"
              opacity="0.3"
              strokeDasharray={
                index === 1
                  ? "4 8"
                  : undefined
              }
            />

          ))}

          <circle
            cx="445"
            cy="160"
            r="4"
            fill="var(--accent)"
          />

          <circle
            cx="195"
            cy="160"
            r="3"
            fill="var(--dm-data-blue)"
          />

        </g>


        {/* Connections */}

        {nodes.map((node) => (

          <path
            key={node.label}
            d={
              `M320 160
              Q${(320 + node.x) / 2}
              ${node.y}
              ${node.x} ${node.y}`
            }
            fill="none"
            stroke={node.color}
            strokeWidth="1.2"
            strokeDasharray="5 8"
            opacity="0.55"
            className="dm-connect-signal"
          />

        ))}


        {/* Distributed professional disciplines */}

        {nodes.map((node) => (

          <g key={node.label}>

            <circle
              cx={node.x}
              cy={node.y}
              r="23"
              fill="var(--surface)"
              stroke={node.color}
              strokeWidth="0.8"
              opacity="0.9"
            />

            <circle
              cx={node.x}
              cy={node.y}
              r="7"
              fill={node.color}
            />

            <text
              x={node.x}
              y={node.y + 43}
              fill="var(--foreground)"
              fontSize="13"
              textAnchor="middle"
            >
              {node.label}
            </text>

          </g>

        ))}


        {/* Central signature */}

        <circle
          cx="320"
          cy="160"
          r="49"
          fill="var(--surface)"
          stroke="var(--accent)"
          strokeWidth="1.3"
        />

        <text
          x="320"
          y="173"
          textAnchor="middle"
          fill="var(--accent)"
          fontSize="39"
          fontFamily="Georgia, serif"
        >
          DM
        </text>

      </svg>

    </div>

  );

}


/* =========================================================
   03 — COLLABORATION AREAS
   ========================================================= */

function CollaborationSection() {

  return (

    <section
      className="dm-connect-collaboration"
      aria-labelledby="collaboration-heading"
    >

      <p className="dm-eyebrow">
        Possibilities without boundaries
      </p>

      <h3
        id="collaboration-heading"
        className="dm-connect-subheading"
      >
        Where ideas come together.
      </h3>

      <div className="dm-connect-collaboration-grid">

        {collaborationAreas.map((area) => (

          <article
            key={area.id}
            className="dm-connect-collaboration-card"
          >

            <div className="dm-connect-card-top">

              <span className="dm-connect-symbol">

                <ConnectSymbol
                  name={area.icon}
                  size={28}
                />

              </span>

              <span
                className="dm-connect-index"
                aria-hidden="true"
              >
                {area.index}
              </span>

            </div>

            <h4>
              {area.title}
            </h4>

            <p className="dm-connect-card-description">
              {area.description}
            </p>

            <ul
              className="dm-connect-topics"
              aria-label={`${area.title} topics`}
            >

              {area.topics.map((topic) => (

                <li key={topic}>
                  {topic}
                </li>

              ))}

            </ul>

          </article>

        ))}

      </div>

    </section>

  );

}


/* =========================================================
   04 — PROFESSIONAL APPROACH
   ========================================================= */

function ProfessionalApproach() {

  return (

    <section
      className="dm-connect-approach"
      aria-labelledby="approach-heading"
    >

      <p className="dm-eyebrow">
        From questions to intelligence
      </p>

      <h3
        id="approach-heading"
        className="dm-connect-subheading"
      >
        How I approach complex problems.
      </h3>

      <ol className="dm-connect-approach-grid">

        {professionalApproach.map((step) => (

          <li
            key={step.index}
            className="dm-connect-approach-step"
          >

            <span
              className="dm-connect-step-number"
              aria-hidden="true"
            >
              {step.index}
            </span>

            <h4>
              {step.title}
            </h4>

            <p>
              {step.description}
            </p>

          </li>

        ))}

      </ol>

    </section>

  );

}


/* =========================================================
   05 — CONSULTING CAPABILITIES
   ========================================================= */

function ConsultingSection() {

  return (

    <section
      className="dm-connect-consulting"
      aria-labelledby="consulting-heading"
    >

      <div className="dm-connect-consulting-intro">

        <p className="dm-eyebrow">
          Strategic &amp; Analytical Intelligence
        </p>

        <h3
          id="consulting-heading"
          className="dm-connect-subheading"
        >

          From complexity

          <span>
            to clarity.
          </span>

        </h3>

        <p className="dm-lead">

          Combining scientific reasoning,
          analytical depth and business
          understanding to investigate
          meaningful challenges.

        </p>

      </div>


      <div className="dm-connect-consulting-list">

        {consultingCapabilities.map((capability) => (

          <article
            key={capability.index}
            className="dm-connect-consulting-item"
          >

            <span
              className="dm-connect-index"
              aria-hidden="true"
            >
              {capability.index}
            </span>

            <div>

              <h4>
                {capability.title}
              </h4>

              <p>
                {capability.description}
              </p>

            </div>

          </article>

        ))}

      </div>

    </section>

  );

}


/* =========================================================
   06 — PROFESSIONAL MEETING SCHEDULER
   ========================================================= */

function MeetingSection() {

  return (

    <section
      className="dm-connect-meeting"
      aria-labelledby="meeting-heading"
    >

      <div className="dm-connect-meeting-content">

        <span className="dm-connect-meeting-icon">

          <ConnectSymbol
            name="calendar"
            size={36}
          />

        </span>

        <p className="dm-eyebrow">
          A meaningful introduction
        </p>

        <h3 id="meeting-heading">

          Let&apos;s start

          <span>
            a conversation.
          </span>

        </h3>

        <p className="dm-connect-meeting-description">
          {contact.meeting.description}
        </p>

        <a
          href={contact.meeting.href}
          target="_blank"
          rel="noopener noreferrer"
          className="dm-connect-meeting-button"
        >

          <span>
            Schedule a conversation
          </span>

          <ConnectSymbol name="arrow" />

        </a>

      </div>


      {/* Appointment details */}

      <div className="dm-connect-appointment">

        <p className="dm-eyebrow">
          Meeting information
        </p>

        <h4>
          {contact.meeting.title}
        </h4>

        <dl>

          <div>

            <dt>Duration</dt>

            <dd>
              {contact.meeting.duration}
            </dd>

          </div>

          <div>

            <dt>Format</dt>

            <dd>
              {contact.meeting.format}
            </dd>

          </div>

          <div>

            <dt>Scheduling</dt>

            <dd>
              {contact.meeting.platform}
            </dd>

          </div>

        </dl>

        <p className="dm-connect-appointment-note">

          Select an available appointment through
          the external booking calendar.
          Meeting times depend on current availability.

        </p>

      </div>

    </section>

  );

}


/* =========================================================
   07 — COMMUNICATION CHANNELS
   ========================================================= */

function CommunicationSection() {

  return (

    <section
      className="dm-connect-channels"
      aria-labelledby="channels-heading"
    >

      <p className="dm-eyebrow">
        Stay connected
      </p>

      <h3
        id="channels-heading"
        className="dm-connect-subheading"
      >
        Choose how to connect.
      </h3>

      <div className="dm-connect-channel-grid">

        {contactChannels.map((channel) => (

          <a
            key={channel.id}
            href={channel.href}
            target={
              channel.external
                ? "_blank"
                : undefined
            }
            rel={
              channel.external
                ? "noopener noreferrer"
                : undefined
            }
            className="dm-connect-channel"
          >

            <div className="dm-connect-channel-top">

              <ConnectSymbol
                name={channel.icon}
                size={27}
              />

              <ConnectSymbol
                name="arrow"
                size={18}
              />

            </div>

            <h4>
              {channel.label}
            </h4>

            <p className="dm-connect-channel-value">
              {channel.value}
            </p>

            <p className="dm-connect-channel-description">
              {channel.description}
            </p>

          </a>

        ))}

      </div>

    </section>

  );

}


/* =========================================================
   08 — MAIN CONNECT SECTION
   ========================================================= */

export default function ConnectSection() {

  return (

    <section
      id="connect"
      className="dm-connect"
      aria-labelledby="connect-heading"
    >

      {/* Editorial introduction */}

      <div className="dm-connect-introduction">

        <p className="dm-eyebrow">
          09 / The Intelligence Universe
        </p>

        <h2 id="connect-heading">

          Intelligence begins

          <span className="dm-connect-heading-accent">
            with a conversation.
          </span>

        </h2>

        <p className="dm-lead">

          Connecting people, ideas and opportunities
          across science, technology, business
          and innovation.

        </p>

      </div>


      <ConnectionConstellation />

      <CollaborationSection />

      <ProfessionalApproach />

      <ConsultingSection />

      <MeetingSection />

      <CommunicationSection />


      {/* Closing signature */}

      <div className="dm-connect-signature">

        <span
          className="dm-connect-signature-symbol"
          aria-hidden="true"
        >
          ◈
        </span>

        <p>

          Understand. Analyze. Activate.

        </p>

        <span>

          Intelligence without boundaries.

        </span>

      </div>

    </section>

  );

}


/* =========================================================
   END — PROFESSIONAL CONNECTION EXPERIENCE
   ========================================================= */