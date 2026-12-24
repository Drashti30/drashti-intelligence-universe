import type {
  ResearchWorkflowStep,
} from "@/config/research";

/* =========================================================
   DM INTELLIGENCE UNIVERSE

   Scientific Research Workflow v1.0
   ========================================================= */

type ResearchWorkflowProps = {
  steps: readonly ResearchWorkflowStep[];
};

export default function ResearchWorkflow({
  steps,
}: ResearchWorkflowProps) {
  return (
    <figure className="dm-research-workflow">

      <figcaption className="dm-research-workflow-caption">
        <span>EXPERIMENTAL WORKFLOW</span>

        <span>
          {String(steps.length).padStart(2, "0")}
          {" "}STAGES
        </span>
      </figcaption>

      <ol className="dm-research-workflow-grid">

        {steps.map((step, index) => (
          <li
            key={step.title}
            className="dm-research-workflow-step"
          >

            {/* Research stage indicator */}

            <div
              className="dm-research-workflow-symbol"
              aria-hidden="true"
            >

              <svg
                viewBox="0 0 64 64"
                width="64"
                height="64"
                focusable="false"
              >

                <circle
                  cx="32"
                  cy="32"
                  r="29"
                  stroke="var(--border)"
                  fill="none"
                  strokeDasharray="2 4"
                />

                <circle
                  cx="32"
                  cy="32"
                  r="21"
                  stroke="var(--research-color)"
                  fill="none"
                  strokeWidth="1.2"
                />

                <circle
                  cx="32"
                  cy="11"
                  r="3"
                  fill="var(--research-color)"
                />

                <text
                  x="32"
                  y="36"
                  textAnchor="middle"
                  fontFamily="var(--font-technical)"
                  fontSize="12"
                  fill="var(--foreground)"
                >
                  {String(index + 1).padStart(2, "0")}
                </text>

              </svg>

            </div>

            <h5>
              {step.title}
            </h5>

            <p>
              {step.description}
            </p>

          </li>
        ))}

      </ol>

      <p className="dm-research-workflow-note">
        Conceptual representation of the research methodology.
      </p>

    </figure>
  );
}

/* =========================================================
   END — SCIENTIFIC RESEARCH WORKFLOW
   ========================================================= */