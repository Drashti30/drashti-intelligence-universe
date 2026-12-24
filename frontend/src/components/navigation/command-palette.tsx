"use client";

import Link from "next/link";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { navigationItems } from "@/config/navigation";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Component: Command Palette
   Version: 1.1

   Features:
   - Intelligent keyword navigation
   - Ctrl / Command + K shortcut
   - Keyboard navigation
   - Real-time search filtering
   - Accessible native dialog
   - Focus management
   - Responsive interaction
   - WCAG Label in Name correction
   ========================================================= */


/* =========================================================
   01 — SEARCH KNOWLEDGE INDEX
   ========================================================= */

const searchKeywords: Record<string, string> = {
  universe:
    "home identity intelligence introduction philosophy data scientist education university",

  expertise:
    "skills python sql r java javascript statistics mathematics machine learning artificial intelligence ai ml engineering analytics visualization tableau power bi cloud algorithms programming",

  work:
    "experience employment career resume professional projects portfolio spacebar kgs bit infotech consulting leadership dashboards forecasting",

  research:
    "science academic phd university unt medeval rag raft llm nlp clinical healthcare medical imaging mri research papers experiments evaluation",

  industries:
    "healthcare finance technology retail manufacturing consulting education media energy innovation business industries",

  lab:
    "experiments playground simulation statistics machine learning neural network forecasting artificial intelligence demonstrations",

  perspectives:
    "articles writing blog opinions insights knowledge thought leadership publications",

  about:
    "biography personal background education qualifications university certifications values interests",

  connect:
    "contact email linkedin github collaboration opportunities hiring recruiter networking",
};


/* =========================================================
   02 — COMMAND PALETTE COMPONENT
   ========================================================= */

export default function CommandPalette() {
  const dialogId = useId();

  const titleId = useId();

  const inputId = useId();

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const inputRef =
    useRef<HTMLInputElement>(null);

  const triggerRef =
    useRef<HTMLButtonElement>(null);

  const resultsRef =
    useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState("");

  const [selectedIndex, setSelectedIndex] =
    useState(0);


  /* =======================================================
     03 — SEARCH PROCESSING
     ======================================================= */

  const searchTerms = query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const filteredItems = navigationItems.filter(
    (item) => {
      if (searchTerms.length === 0) {
        return true;
      }

      const searchableContent = [
        item.label,
        item.description,
        searchKeywords[item.id] ?? "",
      ]
        .join(" ")
        .toLowerCase();

      return searchTerms.every((term) =>
        searchableContent.includes(term)
      );
    }
  );


  /* =======================================================
     04 — DIALOG CONTROLS
     ======================================================= */

  function openPalette() {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) {
      return;
    }

    setQuery("");
    setSelectedIndex(0);

    dialog.showModal();

    inputRef.current?.focus();
  }

  function closePalette() {
    const dialog = dialogRef.current;

    if (dialog?.open) {
      dialog.close();
    }
  }

  function handleDialogClose() {
    setQuery("");
    setSelectedIndex(0);

    triggerRef.current?.focus({
      preventScroll: true,
    });
  }


  /* =======================================================
     05 — GLOBAL KEYBOARD SHORTCUT
     ======================================================= */

  useEffect(() => {
    function handleGlobalKeyDown(
      event: KeyboardEvent
    ) {
      const isSearchShortcut =
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k";

      if (!isSearchShortcut) {
        return;
      }

      event.preventDefault();

      const dialog = dialogRef.current;

      if (!dialog) {
        return;
      }

      if (dialog.open) {
        dialog.close();
        return;
      }

      setQuery("");
      setSelectedIndex(0);

      dialog.showModal();

      inputRef.current?.focus();
    }

    window.addEventListener(
      "keydown",
      handleGlobalKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleGlobalKeyDown
      );
    };
  }, []);


  /* =======================================================
     06 — RESULT SCROLL MANAGEMENT
     ======================================================= */

  useEffect(() => {
    if (!dialogRef.current?.open) {
      return;
    }

    const selectedResult =
      resultsRef.current?.querySelector(
        `[data-command-index="${selectedIndex}"]`
      );

    selectedResult?.scrollIntoView({
      block: "nearest",
      behavior: "instant",
    });
  }, [selectedIndex]);


  /* =======================================================
     07 — COMPONENT RENDERING
     ======================================================= */

  return (
    <>

      {/* ==================================================
          COMMAND PALETTE TRIGGER
          ================================================== */}

      <button
        ref={triggerRef}
        type="button"
        className="dm-command-trigger"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        aria-keyshortcuts="Control+K Meta+K"
        onClick={openPalette}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>

        <span className="dm-command-trigger-label">
          Explore
        </span>

        <kbd
          className="dm-command-shortcut"
          aria-hidden="true"
        >
          Ctrl K
        </kbd>
      </button>


      {/* ==================================================
          NATIVE ACCESSIBLE DIALOG
          ================================================== */}

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="dm-command-dialog"
        aria-labelledby={titleId}
        onClose={handleDialogClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closePalette();
          }
        }}
      >

        <div className="dm-command-shell">

          {/* ==============================================
              DIALOG HEADER
              ============================================== */}

          <div className="dm-command-header">

            <div>
              <p className="dm-eyebrow">
                The Intelligence Universe
              </p>

              <h2 id={titleId}>
                Explore the Universe
              </h2>
            </div>

            <button
              type="button"
              className="dm-command-close"
              aria-label="Close portfolio search"
              onClick={closePalette}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M6 6l12 12" />

                <path d="M18 6 6 18" />
              </svg>
            </button>

          </div>


          {/* ==============================================
              SEARCH INPUT
              ============================================== */}

          <div className="dm-command-search">

            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <circle
                cx="11"
                cy="11"
                r="7"
              />

              <path d="m20 20-4-4" />
            </svg>

            <input
              ref={inputRef}
              id={inputId}
              type="search"
              value={query}
              autoComplete="off"
              spellCheck={false}
              aria-label="Search portfolio"
              placeholder="Search expertise, projects, research..."
              onChange={(event) => {
                setQuery(event.target.value);
                setSelectedIndex(0);
              }}
              onKeyDown={(event) => {

                /* Navigate Down */

                if (event.key === "ArrowDown") {
                  event.preventDefault();

                  if (filteredItems.length === 0) {
                    return;
                  }

                  setSelectedIndex((current) =>
                    Math.min(
                      current + 1,
                      filteredItems.length - 1
                    )
                  );
                }

                /* Navigate Up */

                if (event.key === "ArrowUp") {
                  event.preventDefault();

                  setSelectedIndex((current) =>
                    Math.max(current - 1, 0)
                  );
                }

                /* Activate Selected Result */

                if (event.key === "Enter") {
                  event.preventDefault();

                  if (filteredItems.length === 0) {
                    return;
                  }

                  const selectedLink =
                    resultsRef.current?.querySelector<
                      HTMLAnchorElement
                    >(
                      `[data-command-index="${selectedIndex}"]`
                    );

                  selectedLink?.click();
                }
              }}
            />

          </div>


          {/* ==============================================
              SEARCH RESULTS
              ============================================== */}

          <div
            ref={resultsRef}
            className="dm-command-results"
          >

            <div
              className="dm-command-results-meta"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              {filteredItems.length}{" "}
              {filteredItems.length === 1
                ? "destination"
                : "destinations"}{" "}
              available
            </div>


            {/* Matching Destinations */}

            {filteredItems.length > 0 ? (

              <div className="dm-command-list">

                {filteredItems.map((item, index) => (

                  <Link
                    key={item.id}
                    href={item.href}
                    className={
                      selectedIndex === index
                        ? "dm-command-result is-active"
                        : "dm-command-result"
                    }
                    data-command-index={index}
                    data-active={
                      selectedIndex === index
                    }
                    onMouseEnter={() => {
                      setSelectedIndex(index);
                    }}
                    onFocus={() => {
                      setSelectedIndex(index);
                    }}
                    onClick={closePalette}
                  >

                    {/* Destination Index */}

                    <span
                      className="dm-command-result-index"
                      aria-hidden="true"
                    >
                      {item.index}
                    </span>


                    {/* Destination Information */}

                    <span className="dm-command-result-content">

                      <span className="dm-command-result-title">
                        {item.label}
                      </span>

                      <span className="dm-command-result-description">
                        {item.description}
                      </span>

                    </span>


                    {/* Navigation Indicator */}

                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M7 17 17 7" />

                      <path d="M7 7h10v10" />
                    </svg>

                  </Link>

                ))}

              </div>

            ) : (

              /* Empty Search State */

              <div className="dm-command-empty">

                <p className="dm-eyebrow">
                  No matching destinations
                </p>

                <p>
                  Try searching for Python,
                  research, projects, industries
                  or professional experience.
                </p>

                <button
                  type="button"
                  className="dm-button dm-button-secondary"
                  onClick={() => {
                    setQuery("");
                    setSelectedIndex(0);

                    inputRef.current?.focus();
                  }}
                >
                  Clear search
                </button>

              </div>

            )}

          </div>


          {/* ==============================================
              DIALOG FOOTER
              ============================================== */}

          <div className="dm-command-footer">

            <div
              className="dm-command-keyboard-hints"
              aria-hidden="true"
            >

              <span>
                <kbd>↑</kbd>{" "}
                <kbd>↓</kbd>{" "}
                Navigate
              </span>

              <span>
                <kbd>Enter</kbd>{" "}
                Open
              </span>

              <span>
                <kbd>Esc</kbd>{" "}
                Close
              </span>

            </div>

            <span className="dm-command-signature">
              dm. Intelligence
            </span>

          </div>

        </div>

      </dialog>

    </>
  );
}

/* =========================================================
   END — COMMAND PALETTE
   ========================================================= */