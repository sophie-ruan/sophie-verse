import Link from "next/link";

export default function TravelPage() {
  return (
    <main className="world-page travel-page">
      <div className="stars stars-a" />
      <div className="pixel-grid" />
      <div className="scanlines" />

      <Link className="back-link" href="/">
        &lt; Sophie-verse
      </Link>

      <section className="world-hero" aria-labelledby="travel-title">
        <div className="world-orb travel-orb" />
        <h1 id="travel-title">Travel</h1>
        <p className="world-copy">
          Postcards, routes, city saves, food finds, and future side quests from
          everywhere Sophie lands.
        </p>
      </section>

      <section className="quest-row" aria-label="Travel entries">
        <article>
          <span>City Saves</span>
          <strong>Unlocked</strong>
        </article>
        <article>
          <span>Beach Levels</span>
          <strong>Loading</strong>
        </article>
        <article>
          <span>Food Finds</span>
          <strong>Queued</strong>
        </article>
      </section>
    </main>
  );
}
