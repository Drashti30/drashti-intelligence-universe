import {
  completedCredentials,
  ongoingCredentials,
  type Credential,
  type CredentialIcon,
} from "@/config/credentials";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Certifications & Credentials
   Version: 1.1
   ========================================================= */

/* =========================================================
   CREDENTIAL SYMBOLS
   ========================================================= */

function CredentialSymbol({
  icon,
}: {
  icon: CredentialIcon;
}) {
  const paths = {
    analytics: (
      <>
        <path d="M3 3v18h18" />
        <path d="M7 16v-4" />
        <path d="M12 16V8" />
        <path d="M17 16V5" />
      </>
    ),

    database: (
      <>
        <ellipse
          cx="12"
          cy="5"
          rx="8"
          ry="3"
        />

        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />

        <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </>
    ),

    code: (
      <>
        <path d="m8 6-6 6 6 6" />

        <path d="m16 6 6 6-6 6" />

        <path d="m14 4-4 16" />
      </>
    ),

    business: (
      <>
        <rect
          x="3"
          y="7"
          width="18"
          height="14"
          rx="2"
        />

        <path d="M8 7V4h8v3" />

        <path d="M3 12h18" />

        <path d="M10 12v3h4v-3" />
      </>
    ),

    cloud: (
      <path
        d="M6 18h12a4 4 0 0 0 0-8
        6 6 0 0 0-11.5-1.5
        A4.8 4.8 0 0 0 6 18Z"
      />
    ),
  };

  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[icon]}
    </svg>
  );
}

/* =========================================================
   EXTERNAL LINK SYMBOL
   ========================================================= */

function ExternalLinkSymbol() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

/* =========================================================
   COMPLETED CREDENTIAL CARD
   ========================================================= */

function CredentialCard({
  credential,
  index,
}: {
  credential: Credential;
  index: number;
}) {
  return (
    <article
      className="dm-credential-card"
      aria-labelledby={`credential-${credential.id}`}
    >

      <div className="dm-credential-card-top">

        <span className="dm-credential-icon">
          <CredentialSymbol
            icon={credential.icon}
          />
        </span>

        <span
          className="dm-credential-index"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, "0")}
        </span>

      </div>

      <div className="dm-credential-information">

        <p className="dm-credential-category">
          {credential.category}
        </p>

        <h4
          id={`credential-${credential.id}`}
          className="dm-credential-title"
        >
          {credential.title}
        </h4>

        <p className="dm-credential-issuer">

          {credential.issuer}

          {credential.platform && (
            <>
              {" · "}
              {credential.platform}
            </>
          )}

        </p>

        {credential.year && (
          <p className="dm-credential-year">
            {credential.year}
          </p>
        )}

      </div>

      <ul
        className="dm-credential-skills"
        aria-label={`Skills associated with ${credential.title}`}
      >

        {credential.skills.map((skill) => (
          <li key={skill}>
            {skill}
          </li>
        ))}

      </ul>

      {(credential.verificationUrl ||
        credential.documentUrl) && (

        <div className="dm-credential-actions">

          {credential.verificationUrl && (

            <a
              href={credential.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${credential.title}`}
            >
              Verify credential

              <ExternalLinkSymbol />
            </a>

          )}

          {credential.documentUrl && (

            <a
              href={credential.documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${credential.title} certificate`}
            >
              View certificate

              <ExternalLinkSymbol />
            </a>

          )}

        </div>

      )}

    </article>
  );
}

/* =========================================================
   MAIN CREDENTIALS SECTION
   ========================================================= */

export default function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="dm-credentials"
      aria-labelledby="credentials-heading"
    >

      {/* Section introduction */}

      <div className="dm-credentials-intro">

        <p className="dm-credentials-eyebrow">
          Continuous Learning
        </p>

        <h3
          id="credentials-heading"
          className="dm-credentials-heading"
        >
          Certifications &amp; Credentials
        </h3>

        <p className="dm-credentials-description">
          Professional development across data
          science, analytics, programming and
          emerging intelligence technologies.
        </p>

      </div>

      {/* Completed credentials */}

      <div className="dm-credentials-grid">

        {completedCredentials.map(
          (credential, index) => (

            <CredentialCard
              key={credential.id}
              credential={credential}
              index={index}
            />

          )
        )}

      </div>

      {/* Continuing professional development */}

      {ongoingCredentials.length > 0 && (

        <div className="dm-credentials-ongoing">

          <h4 className="dm-ongoing-heading">
            Currently Exploring
          </h4>

          {ongoingCredentials.map(
            (credential) => (

              <article
                key={credential.id}
                className="dm-ongoing-credential"
              >

                <span className="dm-credential-icon">

                  <CredentialSymbol
                    icon={credential.icon}
                  />

                </span>

                <div className="dm-ongoing-content">

                  <h5>
                    {credential.title}
                  </h5>

                  <p>
                    {credential.issuer}
                    {" · "}
                    Exam preparation
                  </p>

                </div>

                <span className="dm-ongoing-status">

                  <span
                    className="dm-ongoing-indicator"
                    aria-hidden="true"
                  />

                  In progress

                </span>

              </article>

            )
          )}

        </div>

      )}

    </section>
  );
}

/* =========================================================
   END — CREDENTIALS SECTION
   ========================================================= */