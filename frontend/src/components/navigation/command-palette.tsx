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

   Intelligent Command Palette v1.0
   ========================================================= */

/* 01 — SEMANTIC SEARCH VOCABULARY */

const searchKeywords: Record<string, string> = {
  universe:
    "home intelligence ecosystem explore",

  expertise:
    "skills python sql statistics machine learning AI NLP engineering analytics",

  work:
    "experience career employment projects resume dashboard portfolio",

  research:
    "science publications LLM RAG RAFT experiments academic evaluation",

  industries:
    "healthcare finance retail technology consulting business",

  lab:
    "artificial intelligence machine learning models experiments code demos",

  perspectives:
    "articles blog insights opinions innovation",

  about:
    "education university biography background data scientist",

  connect:
    "contact email linkedin github recruiter collaboration opportunities",
};

/* 02 — COMMAND PALETTE COMPONENT */

export default function CommandPalette() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);

  const resultRefs = useRef<
    (HTMLAnchorElement | null)[]
  >([]);

  const dialogId = useId();
  const titleId = useId();

  const [query, setQuery] = useState("");

  const [activeIndex, setActiveIndex] = useState(0);

  /* 03 — SEARCH ENGINE */

  const searchTerms = query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const results = navigationItems.filter((item) => {
    const searchableText = [
      item.label,
      item.description,
      searchKeywords[item.id] ?? "",
    ]
      .join(" ")
      .toLowerCase();

    return searchTerms.every((term) =>
      searchableText.includes(term)
    );
  });

  const selectedIndex = Math.min(
    activeIndex,
    Math.max(0, results.length - 1)
  );

  /* 04 — DIALOG MANAGEMENT */

  function openPalette() {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    setQuery("");
    setActiveIndex(0);

    dialog.showModal();

    inputRef.current?.focus();
  }

  function closePalette() {
    dialogRef.current?.close();
  }

  /* 05 — GLOBAL KEYBOARD SHORTCUT */

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      const isShortcut =
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k";

      if (!isShortcut) return;

      event.preventDefault();

      const dialog = dialogRef.current;

      if (dialog?.open) {
        dialog.close();
      } else {
        openPalette();
      }
    }

    window.addEventListener(
      "keydown",
      handleShortcut
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleShortcut
      );
    };
  }, []);

  /* 06 — RESULT KEYBOARD NAVIGATION */

  function handleNavigation(
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (results.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();

      const nextIndex =
        (selectedIndex + 1) % results.length;

      setActiveIndex(nextIndex);

      resultRefs.current[nextIndex]?.scrollIntoView({
        block: "nearest",
      });
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      const nextIndex =
        (selectedIndex - 1 + results.length) %
        results.length;

      setActiveIndex(nextIndex);

      resultRefs.current[nextIndex]?.scrollIntoView({
        block: "nearest",
      });
    }

    if (event.key === "Enter") {
      event.preventDefault();

      resultRefs.current[selectedIndex]?.click();
    }
  }

  /* 07 — COMMAND PALETTE INTERFACE */

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="dm-command-trigger"
        aria-label="Open portfolio search"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        onClick={openPalette}
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m16 16 4 4" />
        </svg>

        <span className="dm-command-trigger-label">
          Explore
        </span>

        <kbd className="dm-command-shortcut">
          Ctrl / ⌘ K
        </kbd>
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="dm-command-dialog"
        aria-labelledby={titleId}
        onClose={() => {
          setQuery("");
          setActiveIndex(0);
          triggerRef.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closePalette();
          }
        }}
      >
        <div className="dm-command-shell">

          {/* Command palette header */}

          <div className="dm-command-header">
            <div>
              <p className="dm-eyebrow">
                DM Intelligence
              </p>

              <h3 id={titleId}>
                Explore the universe
              </h3>
            </div>

            <button
              type="button"
              className="dm-command-close"
              aria-label="Close search"
              onClick={closePalette}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          {/* Live search input */}

          <div className="dm-command-search">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>

            <input
              ref={inputRef}
              type="search"
              value={query}
              placeholder="Search the portfolio..."
              aria-label="Search portfolio sections"
              autoComplete="off"
              spellCheck={false}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleNavigation}
            />
          </div>

          {/* Search results */}

          <div className="dm-command-results">

            <p
              className="dm-command-result-count"
              role="status"
              aria-live="polite"
            >
              {results.length} destinations available
            </p>

            {results.length === 0 ? (
              <div className="dm-command-empty">
                <h3>No matching destinations</h3>

                <p>
                  Try searching for research, AI,
                  experience, analytics, or contact.
                </p>
              </div>
            ) : (
              <ul className="dm-command-list">
                {results.map((item, index) => (
                  <li key={item.id}>
                    <Link
                      ref={(element) => {
                        resultRefs.current[index] =
                          element;
                      }}
                      href={item.href}
                      className="dm-command-result"
                      data-active={
                        index === selectedIndex
                      }
                      onMouseEnter={() =>
                        setActiveIndex(index)
                      }
                      onFocus={() =>
                        setActiveIndex(index)
                      }
                      onClick={closePalette}
                    >
                      <span
                        className="dm-command-index"
                        aria-hidden="true"
                      >
                        {item.index}
                      </span>

                      <span className="dm-command-result-text">
                        <span className="dm-command-result-title">
                          {item.label}
                        </span>

                        <span className="dm-command-result-description">
                          {item.description}
                        </span>
                      </span>

                      <span aria-hidden="true">
                        ↗
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Keyboard interaction guide */}

          <div className="dm-command-footer">
            <div className="dm-command-keyboard-guide">
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd>
                Navigate
              </span>

              <span>
                <kbd>Enter</kbd>
                Select
              </span>

              <span>
                <kbd>Esc</kbd>
                Close
              </span>
            </div>

            <span className="dm-command-signature">
              Understand. Analyze. Activate.
            </span>
          </div>

        </div>
      </dialog>
    </>
  );
}

/* =========================================================
   END — INTELLIGENT COMMAND PALETTE
   ========================================================= */