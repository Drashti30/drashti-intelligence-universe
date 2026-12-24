import Link from "next/link";

import DMLogo from "@/components/brand/dm-logo";
import DesktopNavigation from "@/components/navigation/desktop-navigation";
import MobileNavigation from "@/components/navigation/mobile-navigation";
import CommandPalette from "@/components/navigation/command-palette";
import ThemeSwitcher from "@/components/theme/theme-switcher";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Component: Site Header
   Version: 1.1

   Features:
   - Signature DM branding
   - Responsive navigation
   - Command palette
   - Light / Dark / System theme
   - Accessible brand navigation
   ========================================================= */

export default function SiteHeader() {
  return (
    <header className="dm-site-header">
      <div className="dm-container">

        {/* ================================================
            PRIMARY HEADER
            ================================================ */}

        <div className="dm-header-primary">

          {/* Signature Brand */}

          <Link
            href="/"
            className="dm-brand-link"
          >
            <DMLogo
              size={56}
              animated={true}
              showWordmark={true}
            />
          </Link>

          {/* ==============================================
              HEADER CONTROLS
              ============================================== */}

          <div className="dm-header-controls">

            {/* Portfolio Command Palette */}

            <CommandPalette />

            {/* Desktop Actions */}

            <div className="dm-header-desktop-actions">

              {/* Professional Status */}

              <div className="dm-header-status">
                <span
                  className="dm-header-status-dot"
                  aria-hidden="true"
                />

                <span>
                  Open to global opportunities
                </span>
              </div>

              {/* Theme Preferences */}

              <ThemeSwitcher />

            </div>

            {/* Responsive Mobile Navigation */}

            <MobileNavigation />

          </div>

        </div>

        {/* ================================================
            SECONDARY DESKTOP NAVIGATION
            ================================================ */}

        <DesktopNavigation />

      </div>
    </header>
  );
}

/* =========================================================
   END — SITE HEADER
   ========================================================= */