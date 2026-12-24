"use client";

import Link from "next/link";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { navigationItems } from "@/config/navigation";
import ThemeSwitcher from "@/components/theme/theme-switcher";

/* =========================================================
   DM INTELLIGENCE UNIVERSE
   Responsive Mobile Navigation
   ========================================================= */

export default function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  const menuId = useId();

  const buttonRef =
    useRef<HTMLButtonElement>(null);

  const containerRef =
    useRef<HTMLDivElement>(null);

  /* Close with Escape or outside interaction */

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    document.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );
    };
  }, [isOpen]);

  /* Reset mobile menu when entering desktop layout */

  useEffect(() => {
    const mediaQuery =
      window.matchMedia("(min-width: 1100px)");

    function handleResize() {
      if (mediaQuery.matches) {
        setIsOpen(false);
      }
    }

    mediaQuery.addEventListener(
      "change",
      handleResize
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="dm-mobile-navigation"
    >
      {/* Accessible menu button */}

      <button
        ref={buttonRef}
        type="button"
        className="dm-menu-trigger"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={
          isOpen
            ? "Close navigation menu"
            : "Open navigation menu"
        }
        onClick={() => setIsOpen((value) => !value)}
      >
        <span
          className="dm-menu-icon"
          data-open={isOpen}
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </span>
      </button>

      {/* Expandable navigation panel */}

      <div
        id={menuId}
        className="dm-mobile-menu"
        hidden={!isOpen}
      >
        {isOpen && (
          <div className="dm-mobile-menu-content">
            <p className="dm-eyebrow">
              Explore the universe
            </p>

            <nav aria-label="Mobile navigation">
              <ul className="dm-mobile-navigation-list">
                {navigationItems.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="dm-mobile-navigation-link"
                      onClick={() => setIsOpen(false)}
                    >
                      <span
                        className="dm-mobile-navigation-index"
                        aria-hidden="true"
                      >
                        {item.index}
                      </span>

                      <span className="dm-mobile-navigation-text">
                        <span className="dm-mobile-navigation-label">
                          {item.label}
                        </span>

                        <span className="dm-mobile-navigation-description">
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
            </nav>

            <div className="dm-mobile-theme-section">
              <p className="dm-eyebrow">
                Appearance
              </p>

              <ThemeSwitcher />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}