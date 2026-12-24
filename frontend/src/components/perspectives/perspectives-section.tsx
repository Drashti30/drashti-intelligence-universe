"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import EditorialArtwork
  from "@/components/perspectives/editorial-artwork";

import {

  editorialIdentity,

  perspectiveArticles,

  perspectiveCategories,

  calculateReadingTime,

  filterPerspectives,

  type PerspectiveArticle,

  type PerspectiveFilter,

} from "@/config/perspectives";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Perspectives & Insights
   Version: 1.0
   ========================================================= */


/* =========================================================
   01 — EDITORIAL SYMBOLS
   ========================================================= */

type EditorialIconName =
  | "arrow"
  | "book"
  | "clock"
  | "search"
  | "close"
  | "link";

function EditorialIcon({
  name,
  size = 20,
}: {
  name: EditorialIconName;
  size?: number;
}) {

  const symbols = {

    arrow: (
      <>
        <path d="M7 17L17 7" />
        <path d="M7 7H17V17" />
      </>
    ),

    book: (
      <>
        <path d="M12 7C9 4 5 4 2 5V20C6 19 9 19 12 22" />
        <path d="M12 7C15 4 19 4 22 5V20C18 19 15 19 12 22" />
        <path d="M12 7V22" />
      </>
    ),

    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7V12L15 14" />
      </>
    ),

    search: (
      <>
        <circle cx="10" cy="10" r="6" />
        <path d="M15 15L21 21" />
      </>
    ),

    close: (
      <>
        <path d="M6 6L18 18" />
        <path d="M18 6L6 18" />
      </>
    ),

    link: (
      <>
        <path d="M10 13A4 4 0 0 0 16 13L20 9A4 4 0 0 0 14 3L12 5" />
        <path d="M14 11A4 4 0 0 0 8 11L4 15A4 4 0 0 0 10 21L12 19" />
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
   02 — ARTICLE METADATA
   ========================================================= */

function ArticleMetadata({
  article,
}: {
  article: PerspectiveArticle;
}) {

  return (

    <div className="dm-perspective-metadata">

      <span>

        {article.category}

      </span>

      <span
        className="dm-perspective-meta-dot"
        aria-hidden="true"
      />

      <span>

        <EditorialIcon
          name="clock"
          size={15}
        />

        {`${calculateReadingTime(article)} min read`}

      </span>

      {article.publicationDate && (

        <>

          <span
            className="dm-perspective-meta-dot"
            aria-hidden="true"
          />

          <time dateTime={article.publicationDate}>

            {article.publicationDate}

          </time>

        </>

      )}

    </div>

  );

}


/* =========================================================
   03 — FEATURED EDITORIAL
   ========================================================= */

function FeaturedArticle({
  article,
  onRead,
}: {
  article: PerspectiveArticle;
  onRead: (id: string) => void;
}) {

  return (

    <article className="dm-perspective-featured">

      <div className="dm-perspective-featured-art">

        <EditorialArtwork
          type={article.artwork}
          color={article.color}
          title={article.title}
        />

      </div>

      <div className="dm-perspective-featured-content">

        <p className="dm-eyebrow">

          Featured perspective / {article.index}

        </p>

        <ArticleMetadata article={article} />

        <h3>

          {article.title}

        </h3>

        <p className="dm-perspective-featured-excerpt">

          {article.excerpt}

        </p>

        <button
          id={`dm-perspective-trigger-${article.id}`}
          type="button"
          className="dm-perspective-read-button"
          onClick={() => onRead(article.id)}
          aria-haspopup="dialog"
          aria-label={`Read essay: ${article.title}`}
        >

          Read essay

          <EditorialIcon name="arrow" />

        </button>

      </div>

    </article>

  );

}


/* =========================================================
   04 — EDITORIAL ARTICLE CARD
   ========================================================= */

function ArticleCard({
  article,
  onRead,
}: {
  article: PerspectiveArticle;
  onRead: (id: string) => void;
}) {

  return (

    <article className="dm-perspective-card">

      <EditorialArtwork
        type={article.artwork}
        color={article.color}
        title={article.title}
      />

      <div className="dm-perspective-card-body">

        <ArticleMetadata article={article} />

        <h3>

          {article.title}

        </h3>

        <p className="dm-perspective-card-excerpt">

          {article.excerpt}

        </p>

        <ul
          className="dm-perspective-tags"
          aria-label="Article topics"
        >

          {article.tags.slice(0, 3).map((tag) => (

            <li key={tag}>

              {tag}

            </li>

          ))}

        </ul>

        <button
          id={`dm-perspective-trigger-${article.id}`}
          type="button"
          className="dm-perspective-card-button"
          onClick={() => onRead(article.id)}
          aria-haspopup="dialog"
          aria-label={`Read essay: ${article.title}`}
        >

          Read essay

          <EditorialIcon
            name="arrow"
            size={18}
          />

        </button>

      </div>

    </article>

  );

}


/* =========================================================
   05 — ARTICLE READING EXPERIENCE

   Native modal dialog:
   - Focus containment
   - Escape to close
   - Background interaction prevention
   - Accessible article title
   ========================================================= */

function ArticleReader({
  article,
  onClose,
}: {
  article: PerspectiveArticle;
  onClose: () => void;
}) {

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const readingRef =
    useRef<HTMLDivElement>(null);

  const closeButtonRef =
    useRef<HTMLButtonElement>(null);

  const [readingProgress, setReadingProgress] =
    useState(0);

  const [copyStatus, setCopyStatus] =
    useState<"idle" | "copied" | "failed">(
      "idle"
    );


  /* Open the native dialog */

  useEffect(() => {

    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }

    closeButtonRef.current?.focus();

    return () => {

      if (dialog.open) {
        dialog.close();
      }

    };

  }, []);


  /* Prevent background page scrolling */

  useEffect(() => {

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {

      document.body.style.overflow =
        previousOverflow;

    };

  }, []);


  /* Calculate actual reading position */

  function updateReadingProgress() {

    const readingElement = readingRef.current;

    if (!readingElement) {
      return;
    }

    const maximumScroll =

      readingElement.scrollHeight -

      readingElement.clientHeight;

    const progress =

      maximumScroll > 0

        ? readingElement.scrollTop /
          maximumScroll * 100

        : 100;

    setReadingProgress(
      Math.max(
        0,
        Math.min(100, Math.round(progress))
      )
    );

  }


  /* Copy a shareable article URL */

  async function copyArticleLink() {

    const url = new URL(window.location.href);

    url.searchParams.set(
      "perspective",
      article.id
    );

    url.hash = "perspectives";

    try {

      if (!navigator.clipboard) {
        throw new Error(
          "Clipboard unavailable."
        );
      }

      await navigator.clipboard.writeText(
        url.toString()
      );

      setCopyStatus("copied");

    } catch {

      setCopyStatus("failed");

    }

  }


  return (

    <dialog
      ref={dialogRef}
      className="dm-perspective-reader"
      aria-labelledby="dm-perspective-reader-title"
      onCancel={(event) => {

        event.preventDefault();

        onClose();

      }}
    >

      {/* Reader navigation */}

      <div className="dm-perspective-reader-toolbar">

        <span className="dm-perspective-reader-brand">

          <span aria-hidden="true">◈</span>

          Perspectives

        </span>

        <div className="dm-perspective-reader-actions">

          <button
            type="button"
            className="dm-perspective-reader-control"
            onClick={copyArticleLink}
            aria-label="Copy article link"
            title="Copy article link"
          >

            <EditorialIcon
              name="link"
              size={21}
            />

          </button>

          <button
            ref={closeButtonRef}
            type="button"
            className="dm-perspective-reader-control"
            onClick={onClose}
            aria-label="Close article"
            title="Close article"
          >

            <EditorialIcon
              name="close"
              size={24}
            />

          </button>

        </div>

      </div>


      {/* Actual reading progress */}

      <div
        className="dm-perspective-reading-progress"
        role="progressbar"
        aria-label="Article reading position"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={readingProgress}
      >

        <div
          style={{
            width: `${readingProgress}%`,
          }}
        />

      </div>


      {/* Clipboard status */}

      <p
        role="status"
        className="dm-perspective-copy-status"
        hidden={copyStatus === "idle"}
      >

        {copyStatus === "copied"

          ? "Article link copied."

          : "Unable to copy automatically. Close the reader and copy the page URL."}

      </p>


      {/* Editorial reading area */}

      <div
        ref={readingRef}
        className="dm-perspective-reader-scroll"
        onScroll={updateReadingProgress}
        tabIndex={0}
        role="region"
        aria-label="Article content"
      >

        <article className="dm-perspective-reader-article">

          <header>

            <p className="dm-eyebrow">

              Perspectives / {article.index}

            </p>

            <ArticleMetadata article={article} />

            <h2 id="dm-perspective-reader-title">

              {article.title}

            </h2>

            <p className="dm-perspective-reader-subtitle">

              {article.subtitle}

            </p>

            <div className="dm-perspective-byline">

              <span
                className="dm-perspective-author-symbol"
                aria-hidden="true"
              >

                DM

              </span>

              <div>

                <strong>

                  {editorialIdentity.author}

                </strong>

                <span>

                  Data Science · AI · Research

                </span>

              </div>

            </div>

          </header>


          {/* Article illustration */}

          <div className="dm-perspective-reader-art">

            <EditorialArtwork
              type={article.artwork}
              color={article.color}
              title={article.title}
            />

          </div>


          {/* Opening paragraphs */}

          <div className="dm-perspective-prose">

            {article.introduction.map(
              (paragraph, index) => (

                <p
                  key={`intro-${index}`}
                  className={
                    index === 0
                      ? "dm-perspective-opening"
                      : undefined
                  }
                >

                  {paragraph}

                </p>

              )
            )}


            {/* Structured article sections */}

            {article.sections.map(
              (section, sectionIndex) => (

                <section
                  key={section.heading}
                  className="dm-perspective-prose-section"
                >

                  <h3>

                    {section.heading}

                  </h3>

                  {section.paragraphs.map(
                    (paragraph, index) => (

                      <p
                        key={
                          `${sectionIndex}-${index}`
                        }
                      >

                        {paragraph}

                      </p>

                    )
                  )}

                </section>

              )
            )}


            {/* Closing thoughts */}

            <section className="dm-perspective-conclusion">

              <p className="dm-eyebrow">

                Closing perspective

              </p>

              {article.conclusion.map(
                (paragraph, index) => (

                  <p key={index}>

                    {paragraph}

                  </p>

                )
              )}

            </section>

          </div>


          {/* Article topics */}

          <ul
            className="dm-perspective-tags"
            aria-label="Article topics"
          >

            {article.tags.map((tag) => (

              <li key={tag}>

                {tag}

              </li>

            ))}

          </ul>


          {/* Optional verified external publication */}

          {article.externalPublication && (

            <a
              href={
                article.externalPublication.href
              }
              target="_blank"
              rel="noopener noreferrer"
              className="dm-perspective-read-button"
            >

              {`Read on ${
                article.externalPublication.platform
              }`}

              <EditorialIcon name="arrow" />

            </a>

          )}


          {/* Article closing signature */}

          <footer className="dm-perspective-reader-footer">

            <span aria-hidden="true">◈</span>

            <p>

              Understand. Analyze. Activate.

            </p>

            <button
              type="button"
              className="dm-perspective-return-button"
              onClick={onClose}
            >

              Return to Perspectives

            </button>

          </footer>

        </article>

      </div>

    </dialog>

  );

}


/* =========================================================
   06 — MAIN PERSPECTIVES SECTION
   ========================================================= */

export default function PerspectivesSection() {

  const [category, setCategory] =
    useState<PerspectiveFilter>(
      "All Perspectives"
    );

  const [search, setSearch] =
    useState("");

  const [activeArticleId, setActiveArticleId] =
    useState<string | null>(null);

  const lastTriggerRef =
    useRef<HTMLElement | null>(null);

  const sectionRef =
    useRef<HTMLElement>(null);


  /* Filter and search the editorial archive */

  const filteredArticles = useMemo(() => {

    const query = search
      .trim()
      .toLowerCase();

    const articles =
      filterPerspectives(category);

    if (!query) {
      return articles;
    }

    return articles.filter((article) => {

      const searchableContent = [

        article.title,

        article.subtitle,

        article.excerpt,

        article.category,

        ...article.tags,

      ].join(" ").toLowerCase();

      return searchableContent.includes(query);

    });

  }, [category, search]);


  /* Resolve the article selected for reading */

  const activeArticle =
    perspectiveArticles.find(
      (article) =>
        article.id === activeArticleId
    );


  /* Display the featured article only when
     the complete editorial archive is selected */

  const featuredArticle =

    category === "All Perspectives" &&
    search.trim() === ""

      ? filteredArticles.find(
          (article) => article.featured
        )

      : undefined;

  const archiveArticles =
    filteredArticles.filter(
      (article) =>
        article.id !== featuredArticle?.id
    );


  /* Restore shared article URLs after hydration */

  useEffect(() => {

    function synchronizeArticle() {

      const url = new URL(
        window.location.href
      );

      const requestedArticle =
        url.searchParams.get("perspective");

      const validArticle =
        perspectiveArticles.find(
          (article) =>
            article.id === requestedArticle
        );

      setActiveArticleId(
        validArticle?.id ?? null
      );

    }

    const frameId = requestAnimationFrame(
      synchronizeArticle
    );

    window.addEventListener(
      "popstate",
      synchronizeArticle
    );

    return () => {

      cancelAnimationFrame(frameId);

      window.removeEventListener(
        "popstate",
        synchronizeArticle
      );

    };

  }, []);


  /* Launch a reading experience */

  function openArticle(id: string) {

    lastTriggerRef.current =

      document.activeElement instanceof HTMLElement

        ? document.activeElement

        : null;

    const url = new URL(
      window.location.href
    );

    url.searchParams.set(
      "perspective",
      id
    );

    url.hash = "perspectives";

    window.history.replaceState(
      window.history.state,
      "",
      url
    );

    setActiveArticleId(id);

  }


  /* Close the reader and restore focus */

  function closeArticle() {

    const url = new URL(
      window.location.href
    );

    url.searchParams.delete(
      "perspective"
    );

    window.history.replaceState(
      window.history.state,
      "",
      url
    );

    setActiveArticleId(null);

    requestAnimationFrame(() => {

      if (
        lastTriggerRef.current?.isConnected
      ) {

        lastTriggerRef.current.focus();

      } else {

        sectionRef.current?.focus();

      }

    });

  }


  /* Clear archive filters */

  function resetFilters() {

    setCategory("All Perspectives");

    setSearch("");

  }


  return (

    <section
      ref={sectionRef}
      id="perspectives"
      tabIndex={-1}
      className="dm-perspectives"
      aria-labelledby="perspectives-heading"
    >

      {/* Editorial introduction */}

      <header className="dm-perspectives-introduction">

        <p className="dm-eyebrow">

          07 / The Intelligence Universe

        </p>

        <h2 id="perspectives-heading">

          Beyond the

          <span>algorithm.</span>

        </h2>

        <p className="dm-lead">

          {editorialIdentity.description}

        </p>

        <div className="dm-perspectives-editorial-line">

          <EditorialIcon
            name="book"
            size={23}
          />

          <span>

            A collection of ideas, observations
            and scientific perspectives.

          </span>

        </div>

      </header>


      {/* Search and category navigation */}

      <div className="dm-perspectives-toolbar">

        <div
          className="dm-perspectives-filters"
          role="group"
          aria-label="Filter perspectives by category"
        >

          {perspectiveCategories.map(
            (item) => (

              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                className="dm-perspective-filter"
                onClick={() => setCategory(item)}
              >

                {item}

              </button>

            )
          )}

        </div>

        <div className="dm-perspectives-search">

          <EditorialIcon name="search" />

          <label
            htmlFor="dm-perspectives-search"
            className="dm-editorial-sr-only"
          >

            Search perspectives

          </label>

          <input
            id="dm-perspectives-search"
            type="search"
            placeholder="Search essays..."
            value={search}
            onChange={(event) =>

              setSearch(
                event.currentTarget.value
              )

            }
          />

        </div>

      </div>


      {/* Search result information */}

      <div className="dm-perspective-results">

        <p role="status">

          {`${filteredArticles.length} ${
            filteredArticles.length === 1
              ? "perspective"
              : "perspectives"
          }`}

        </p>

        {(category !== "All Perspectives" ||
          search.trim() !== "") && (

          <button
            type="button"
            onClick={resetFilters}
            className="dm-perspective-reset"
          >

            Clear filters

          </button>

        )}

      </div>


      {/* Featured editorial */}

      {featuredArticle && (

        <FeaturedArticle
          article={featuredArticle}
          onRead={openArticle}
        />

      )}


      {/* Remaining editorial collection */}

      {archiveArticles.length > 0 && (

        <div className="dm-perspective-archive-grid">

          {archiveArticles.map((article) => (

            <ArticleCard
              key={article.id}
              article={article}
              onRead={openArticle}
            />

          ))}

        </div>

      )}


      {/* Empty search state */}

      {filteredArticles.length === 0 && (

        <div className="dm-perspective-empty">

          <EditorialIcon
            name="search"
            size={36}
          />

          <h3>

            No matching perspectives.

          </h3>

          <p>

            Try another keyword or select
            a different editorial category.

          </p>

          <button
            type="button"
            className="dm-perspective-read-button"
            onClick={resetFilters}
          >

            Explore all perspectives

            <EditorialIcon name="arrow" />

          </button>

        </div>

      )}


      {/* Editorial closing statement */}

      <div className="dm-perspectives-signature">

        <span aria-hidden="true">

          ◈

        </span>

        <p>

          {editorialIdentity.philosophy}

        </p>

        <a
          href="#connect"
          className="dm-perspective-signature-link"
        >

          Continue the conversation

          <EditorialIcon
            name="arrow"
            size={19}
          />

        </a>

      </div>


      {/* Mount article reader only when required */}

      {activeArticle && (

        <ArticleReader
          key={activeArticle.id}
          article={activeArticle}
          onClose={closeArticle}
        />

      )}

    </section>

  );

}


/* =========================================================
   END — PERSPECTIVES & INSIGHTS
   ========================================================= */