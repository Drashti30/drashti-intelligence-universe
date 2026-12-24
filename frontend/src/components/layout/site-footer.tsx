import Link from "next/link";

import DMLogo from "@/components/brand/dm-logo";

import { navigationItems } from "@/config/navigation";

/* =========================================================
   DM INTELLIGENCE UNIVERSE
   Global Website Footer v1.0
   ========================================================= */

export default function SiteFooter() {
  return (
    <footer className="dm-site-footer">
      <div className="dm-container">

        <div className="dm-footer-main">

          <div className="dm-footer-brand">
            <Link
              href="/"
              className="dm-brand-link"
              aria-label="Drashti Mehta — Home"
            >
              <DMLogo
                size={64}
                animated={false}
                showWordmark={true}
              />
            </Link>

            <p className="dm-footer-description">
              Exploring the intersection of science,
              technology, data and human ambition.
            </p>

            <p className="dm-technical dm-accent">
              Understand. Analyze. Activate.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="dm-eyebrow">
              Explore
            </p>

            <ul className="dm-footer-navigation">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <Link href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

        </div>

        <div className="dm-footer-bottom">
          <span>
            © Drashti Mehta. All rights reserved.
          </span>

          <span>
            Designed with curiosity. Built with intelligence.
          </span>

          <Link href="/#main-content">
            Back to top ↑
          </Link>
        </div>

      </div>
    </footer>
  );
}