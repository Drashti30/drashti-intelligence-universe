import Link from "next/link";


export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="dm-container dm-not-found"
    >
      <div className="dm-not-found-visual">
        <svg
          width="180"
          height="180"
          viewBox="0 0 180 180"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="90"
            cy="90"
            r="75"
            stroke="currentColor"
            strokeDasharray="5 8"
          />

          <circle
            cx="90"
            cy="90"
            r="50"
            stroke="currentColor"
            opacity=".5"
          />

          <circle
            cx="90"
            cy="90"
            r="8"
            fill="currentColor"
          />

          <ellipse
            cx="90"
            cy="90"
            rx="80"
            ry="35"
            transform="rotate(-35 90 90)"
            stroke="currentColor"
          />
        </svg>
      </div>

      <p className="dm-eyebrow">
        404 / UNCHARTED TERRITORY
      </p>

      <h1>Beyond the known universe.</h1>

      <p>
        The page you are looking for does not exist
        or may have moved to another part of
        The Intelligence Universe.
      </p>

      <div className="dm-detail-actions">
        <Link
          href="/"
          className="dm-button dm-button-primary"
        >
          Return to Universe
        </Link>

        <Link
          href="/projects"
          className="dm-button dm-button-secondary"
        >
          Explore projects
        </Link>
      </div>
    </main>
  );
}