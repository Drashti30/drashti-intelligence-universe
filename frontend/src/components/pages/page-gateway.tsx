import Link from "next/link";


const routes = [
  {
    title: "Expertise",
    description: "Eight professional disciplines",
    href: "/expertise",
    index: "01",
  },

  {
    title: "Professional Work",
    description: "Experience and contributions",
    href: "/work",
    index: "02",
  },

  {
    title: "Projects",
    description: "Individual technical case studies",
    href: "/projects",
    index: "03",
  },

  {
    title: "Research",
    description: "Scientific investigations",
    href: "/research",
    index: "04",
  },

  {
    title: "Industries",
    description: "Applied intelligence across domains",
    href: "/industries",
    index: "05",
  },

  {
    title: "Laboratory",
    description: "Interactive computational experiments",
    href: "/lab",
    index: "06",
  },

  {
    title: "Perspectives",
    description: "Ideas beyond the algorithm",
    href: "/perspectives",
    index: "07",
  },

  {
    title: "About",
    description: "Academic and professional journey",
    href: "/about",
    index: "08",
  },

  {
    title: "Connect",
    description: "Professional communication",
    href: "/connect",
    index: "09",
  },
];


export default function PageGateway() {
  return (
    <section
      className="dm-page-gateway"
      aria-labelledby="dm-gateway-heading"
    >
      <p className="dm-eyebrow">
        EXPLORE / PROFESSIONAL DIRECTORY
      </p>

      <h2 id="dm-gateway-heading">
        Discover the universe.
      </h2>

      <p>
        Explore individual disciplines, investigations
        and experiences through their dedicated pages.
      </p>

      <nav
        className="dm-page-gateway-grid"
        aria-label="Professional page directory"
      >
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
          >
            <span className="dm-gateway-index">
              {route.index}
            </span>

            <div>
              <strong>{route.title}</strong>

              <span>{route.description}</span>
            </div>

            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </nav>
    </section>
  );
}