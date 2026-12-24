import Link from "next/link";

import DMLogo from "@/components/brand/dm-logo";
import { navigationItems } from "@/config/navigation";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Component: Site Footer
   Version: 1.1

   Features:
   - Signature DM branding
   - Professional philosophy
   - Global portfolio navigation
   - Accessible brand navigation
   - Back-to-top navigation
   - Responsive footer architecture
   ========================================================= */

export default function SiteFooter() {
  const currentYear = 2026;

  return (
    <footer className="dm-site-footer">
      <div className="dm-container">

        {/* ================================================
            PRIMARY FOOTER
            ================================================ */}

        <div className="dm-footer-main">

          {/* Signature Brand */}

          <div className="dm-footer-brand">

            <Link
              href="/"
              className="dm-brand-link"
            >
              <DMLogo
                size={64}
                animated={false}
                showWordmark={true}
              />
            </Link>

            <p className="dm-footer-description">
              Connecting science, engineering and strategy
              to transform complex data into meaningful
              intelligence.
            </p>

            <p className="dm-footer-philosophy">
              Understand · Analyze · Activate
            </p>

          </div>

          {/* ==============================================
              FOOTER NAVIGATION
              ============================================== */}

          <nav
            className="dm-footer-navigation"
            aria-label="Footer navigation"
          >
            <p className="dm-eyebrow">
              Explore the Universe
            </p>

            <div className="dm-footer-links">
              {navigationItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="dm-footer-link"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    minWidth: "44px",
                    minHeight: "44px",
                    paddingInline: "6px",
                    boxSizing: "border-box",
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>

          </nav>

        </div>

        {/* ================================================
            FOOTER BOTTOM
            ================================================ */}

        <div className="dm-footer-bottom">

          {/* Copyright */}

          <p className="dm-footer-copyright">
            © {currentYear} Drashti Mehta.
            All rights reserved.
          </p>

          {/* Brand Identity */}

          <p className="dm-footer-signature">
            Intelligence without boundaries.
          </p>

          {/* Back to Top */}

          <Link
            href="/#main-content"
            className="dm-footer-back-to-top"
          >
            <span>Back to top</span>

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
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>

          </Link>

        </div>

      </div>
    </footer>
  );
}

/* =========================================================
   END — SITE FOOTER
   ========================================================= */