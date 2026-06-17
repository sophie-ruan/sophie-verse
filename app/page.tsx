import Link from "next/link";

const planets = [
  {
    href: "/travel",
    label: "Travel",
    className: "orbit-travel",
  },
  {
    href: "/ux-design",
    label: "UX Design Work",
    className: "orbit-ux",
  },
  {
    href: "/music",
    label: "Music",
    className: "orbit-music",
  },
];

export default function Home() {
  return (
    <main className="sophie-verse">
      <div className="stars stars-a" />
      <div className="stars stars-b" />
      <div className="pixel-grid" />
      <div className="scanlines" />

      <section className="orbital-stage" aria-label="Sophie-verse planets">
        <div className="sophie-core">
          <h1>
            <span className="title-intro">Welcome to the</span>{" "}
            <span className="title-name">Sophie-verse</span>
          </h1>
        </div>

        {planets.map((planet) => (
          <div
            className={`planet-float ${planet.className}`}
            key={planet.href}
          >
            <Link
              aria-label={`Go to ${planet.label}`}
              className="planet-sprite"
              href={planet.href}
            >
              <span aria-hidden="true" className="planet-orb" />
              <span className="planet-title">{planet.label}</span>
            </Link>
          </div>
        ))}
      </section>
    </main>
  );
}
