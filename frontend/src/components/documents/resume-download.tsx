import { identity } from "@/config/identity";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Reusable Resume Download Component

   Version: 1.0
   ========================================================= */

type ResumeDownloadProps = {
  variant?: "primary" | "secondary";
  showMetadata?: boolean;
  className?: string;
};

export default function ResumeDownload({
  variant = "primary",
  showMetadata = false,
  className = "",
}: ResumeDownloadProps) {

  const resume = identity.documents.resume;

  return (
    <div
      className={[
        "dm-resume-download",
        className,
      ].filter(Boolean).join(" ")}
    >

      <a
        href={resume.src}
        download={resume.filename}
        className={`dm-button dm-button-${variant}`}
      >

        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M12 3v12" />

          <path d="m7 10 5 5 5-5" />

          <path d="M5 17v4h14v-4" />
        </svg>

        <span>
          {resume.downloadLabel}
        </span>

      </a>

      {showMetadata && (

        <p className="dm-resume-download-metadata">
          {resume.format}

          <span aria-hidden="true">
            {" · "}
          </span>

          {resume.pages} pages
        </p>

      )}

    </div>
  );
}

/* =========================================================
   END — RESUME DOWNLOAD COMPONENT
   ========================================================= */