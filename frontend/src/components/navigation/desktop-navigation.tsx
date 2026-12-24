import Link from "next/link";

import { navigationItems } from "@/config/navigation";

/* =========================================================
   DM INTELLIGENCE UNIVERSE
   Desktop Navigation Component
   ========================================================= */

export default function DesktopNavigation() {
  return (
    <nav
      className="dm-desktop-navigation"
      aria-label="Primary navigation"
    >
      <ul className="dm-desktop-navigation-list">
        {navigationItems.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              className="dm-navigation-link"
            >
              <span
                className="dm-navigation-index"
                aria-hidden="true"
              >
                {item.index}
              </span>

              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}