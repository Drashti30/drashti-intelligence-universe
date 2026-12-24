import Link from "next/link";

import DMLogo from "@/components/brand/dm-logo";

import ThemeSwitcher from "@/components/theme/theme-switcher";

import DesktopNavigation from "./desktop-navigation";

import MobileNavigation from "./mobile-navigation";

import CommandPalette from "./command-palette";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Global Website Header v1.1
   ========================================================= */

export default function SiteHeader() {
  return (
    <header className="dm-site-header">
      <div className="dm-container">

        {/* 01 — Primary brand row */}

        <div className="dm-header-primary">

          {/* Signature brand identity */}

          <Link
            href="/"
            className="dm-brand-link"
            aria-label="Drashti Mehta — Home"
          >
            <DMLogo
              size={56}
              animated={true}
              showWordmark={true}
            />
          </Link>

          {/* 02 — Global interactive controls */}

          <div className="dm-header-controls">

            <CommandPalette />

            {/* Desktop-specific controls */}

            <div className="dm-header-desktop-actions">
              <span className="dm-header-status">
                <span
                  className="dm-header-status-dot"
                  aria-hidden="true"
                />

                Exploring intelligence
              </span>

              <ThemeSwitcher />
            </div>

            {/* Mobile and tablet navigation */}

            <MobileNavigation />

          </div>

        </div>

        {/* 03 — Desktop navigation */}

        <DesktopNavigation />

      </div>
    </header>
  );
}

/* =========================================================
   END — GLOBAL WEBSITE HEADER v1.1
   ========================================================= */