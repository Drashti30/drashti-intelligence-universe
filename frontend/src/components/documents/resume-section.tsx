import ResumeDownload
  from "@/components/documents/resume-download";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Resume Section — Editorial Edition
   Version: 2.0
   ========================================================= */

export default function ResumeSection() {
  return (
    <section
      id="resume"
      className="dm-resume-section"
      aria-labelledby="resume-heading"
    >

      <div className="dm-resume-section-content">

        <h2
          id="resume-heading"
          className="dm-resume-section-heading"
        >
          My Journey
        </h2>

        <ResumeDownload variant="primary" />

      </div>

    </section>
  );
}

/* =========================================================
   END — RESUME SECTION V2.0
   ========================================================= */