import { BreadcrumbStructuredData } from "@/components/pages/structured-data";

import Link from "next/link";

import type {
  ReactNode,
  CSSProperties,
} from "react";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Universal Professional Page Architecture
   Version: 1.0
   ========================================================= */


/* =========================================================
   01 — TYPE DEFINITIONS
   ========================================================= */

export type PageBreadcrumb = {
  label: string;
  href: string;
};

export type PageMetric = {
  value: string;
  label: string;
  context: string;
};

export type PageResource = {
  label: string;
  href: string;
};

export type DirectoryItem = {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  href: string;
  category?: string;
  color?: string;
  index?: string;
};


/* =========================================================
   02 — PAGE BREADCRUMBS
   ========================================================= */

export function Breadcrumbs({
  items,
  current,
}: {
  items: readonly PageBreadcrumb[];
  current: string;
}) {
  return (
    <nav
      className="dm-page-breadcrumbs"
      aria-label="Breadcrumb"
    >
      <ol>
        <li>
          <Link href="/">Universe</Link>
        </li>

        {items.map((item) => (
          <li key={item.href}>
            <span aria-hidden="true">/</span>

            <Link href={item.href}>
              {item.label}
            </Link>
          </li>
        ))}

        <li>
          <span aria-hidden="true">/</span>

          <span aria-current="page">
            {current}
          </span>
        </li>
      </ol>
    </nav>
  );
}


/* =========================================================
   03 — UNIVERSAL PAGE SHELL
   ========================================================= */

export function DetailPage({
  title,
  subtitle,
  description,
  eyebrow,
  breadcrumbs = [],
  breadcrumbLabel,
  canonicalPath,
  color = "var(--accent)",
  children,
}: {
  title: string;
  subtitle?: string;
  description?: string;
  eyebrow: string;
  breadcrumbs?: readonly PageBreadcrumb[];
  breadcrumbLabel?: string;
  canonicalPath?: string;
  color?: string;
  children: ReactNode;
}) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="dm-container dm-detail-page"
      style={{
        "--page-accent": color,
      } as CSSProperties}
    >
      {canonicalPath && (
        <BreadcrumbStructuredData
          items={[
            {
              label: "Universe",
              href: "/",
            },

            ...breadcrumbs,

            {
              label: breadcrumbLabel ?? title,
              href: canonicalPath,
            },
          ]}
        />
      )}

      <Breadcrumbs
        items={breadcrumbs}
        current={breadcrumbLabel ?? title}
      />

      <header className="dm-detail-hero">
        <div className="dm-detail-hero-content">
          <p className="dm-eyebrow">
            {eyebrow}
          </p>

          <h1>{title}</h1>

          {subtitle && (
            <p className="dm-detail-subtitle">
              {subtitle}
            </p>
          )}

          {description && (
            <p className="dm-detail-description">
              {description}
            </p>
          )}
        </div>

        <svg
          className="dm-detail-orbit"
          viewBox="0 0 320 320"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="160"
            cy="160"
            r="140"
            stroke="currentColor"
            opacity=".18"
          />

          <circle
            cx="160"
            cy="160"
            r="100"
            stroke="currentColor"
            opacity=".25"
          />

          <circle
            cx="160"
            cy="160"
            r="55"
            stroke="currentColor"
          />

          <ellipse
            cx="160"
            cy="160"
            rx="145"
            ry="65"
            transform="rotate(45 160 160)"
            stroke="currentColor"
          />

          <ellipse
            cx="160"
            cy="160"
            rx="145"
            ry="65"
            transform="rotate(-45 160 160)"
            stroke="currentColor"
          />

          <circle
            cx="160"
            cy="160"
            r="7"
            fill="currentColor"
          />

          <circle
            cx="160"
            cy="20"
            r="4"
            fill="currentColor"
          />

          <circle
            cx="300"
            cy="160"
            r="4"
            fill="currentColor"
          />

          <circle
            cx="60"
            cy="160"
            r="4"
            fill="currentColor"
          />
        </svg>
      </header>

      <div className="dm-detail-body">
        {children}
      </div>

      <footer className="dm-detail-footer">
        <div>
          <p className="dm-eyebrow">
            THE INTELLIGENCE UNIVERSE
          </p>

          <p>
            Understand. Analyze. Activate.
          </p>
        </div>

        <div className="dm-detail-actions">
          <Link
            href="/"
            className="dm-button dm-button-secondary"
          >
            Return to Universe
          </Link>

          <Link
            href="/connect"
            className="dm-button dm-button-primary"
          >
            Connect with Drashti
          </Link>
        </div>
      </footer>
    </main>
  );
}


/* =========================================================
   04 — CONTENT SECTION
   ========================================================= */

export function ContentSection({
  title,
  children,
  id,
}: {
  title: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      className="dm-detail-content-section"
    >
      <h2>{title}</h2>

      <div className="dm-detail-section-content">
        {children}
      </div>
    </section>
  );
}


/* =========================================================
   05 — PARAGRAPH COLLECTION
   ========================================================= */

export function Paragraphs({
  items,
}: {
  items: readonly string[];
}) {
  return (
    <div className="dm-detail-paragraphs">
      {items.map((item, index) => (
        <p key={index}>
          {item}
        </p>
      ))}
    </div>
  );
}


/* =========================================================
   06 — STRUCTURED EVIDENCE LIST
   ========================================================= */

export function EvidenceList({
  items,
}: {
  items: readonly string[];
}) {
  if (!items.length) {
    return null;
  }

  return (
    <ul className="dm-detail-evidence-list">
      {items.map((item, index) => (
        <li key={index}>
          <span
            className="dm-detail-list-index"
            aria-hidden="true"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}


/* =========================================================
   07 — TECHNOLOGY COLLECTION
   ========================================================= */

export function TechnologyList({
  items,
}: {
  items: readonly string[];
}) {
  return (
    <ul className="dm-detail-technologies">
      {items.map((item, index) => (
        <li key={`${item}-${index}`}>
          {item}
        </li>
      ))}
    </ul>
  );
}


/* =========================================================
   08 — PROFESSIONAL METRICS
   ========================================================= */

export function MetricGrid({
  metrics,
}: {
  metrics?: readonly PageMetric[];
}) {
  if (!metrics?.length) {
    return null;
  }

  return (
    <dl className="dm-detail-metric-grid">
      {metrics.map((metric, index) => (
        <div key={index}>
          <dt>{metric.label}</dt>

          <dd>
            <strong>{metric.value}</strong>

            <p>{metric.context}</p>
          </dd>
        </div>
      ))}
    </dl>
  );
}


/* =========================================================
   09 — RESOURCE LINKS
   ========================================================= */

export function ResourceLinks({
  items,
}: {
  items?: readonly PageResource[];
}) {
  if (!items?.length) {
    return null;
  }

  return (
    <div className="dm-detail-resources">
      {items.map((item, index) => {
        const href = item.href.startsWith("#")
          ? `/${item.href}`
          : item.href;

        const external =
          href.startsWith("https://") ||
          href.startsWith("http://");

        return (
          <Link
            key={`${href}-${index}`}
            href={href}
            className="dm-button dm-button-secondary"
            target={external ? "_blank" : undefined}
            rel={
              external
                ? "noopener noreferrer"
                : undefined
            }
          >
            {item.label}

            <span aria-hidden="true">↗</span>
          </Link>
        );
      })}
    </div>
  );
}


/* =========================================================
   10 — PROFESSIONAL DIRECTORY
   ========================================================= */

export function PageDirectory({
  items,
}: {
  items: readonly DirectoryItem[];
}) {
  return (
    <div className="dm-page-directory">
      {items.map((item) => (
        <article
          key={item.id}
          className="dm-page-directory-card"
          style={{
            "--directory-accent":
              item.color ?? "var(--accent)",
          } as CSSProperties}
        >
          <div className="dm-directory-card-top">
            <span>
              {item.category ?? "Explore"}
            </span>

            {item.index && (
              <span>{item.index}</span>
            )}
          </div>

          <h3>
            <Link href={item.href}>
              {item.title}
            </Link>
          </h3>

          {item.subtitle && (
            <p className="dm-directory-subtitle">
              {item.subtitle}
            </p>
          )}

          <p>{item.description}</p>

          <Link
            href={item.href}
            className="dm-directory-explore"
            aria-label={`Explore ${item.title}`}
          >
            Explore

            <span aria-hidden="true">↗</span>
          </Link>
        </article>
      ))}
    </div>
  );
}


/* =========================================================
   END — UNIVERSAL PROFESSIONAL PAGE ARCHITECTURE
   ========================================================= */