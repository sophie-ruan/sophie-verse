import Link from "next/link";

export default function UxDesignPage() {
  return (
    <main className="world-page ux-page">
      <div className="stars stars-b" />
      <div className="pixel-grid" />
      <div className="scanlines" />

      <Link className="back-link" href="/">
        &lt; Sophie-verse
      </Link>

      <section className="world-hero" aria-labelledby="ux-title">
        <div className="world-orb ux-orb" />
        <h1 id="ux-title">UX Design Work</h1>
        <p className="world-copy">
          Interface quests, research logs, prototypes, and case-study portals
          from Sophie&apos;s design universe.
        </p>
      </section>

      <section className="quest-row" aria-label="UX design entries">
        <article>
          <span>Research Logs</span>
          <strong>Unlocked</strong>
        </article>
        <article>
          <span>Prototype Lab</span>
          <strong>Loading</strong>
        </article>
        <article>
          <span>Case Studies</span>
          <strong>Queued</strong>
        </article>
      </section>
    </main>
  );
}
