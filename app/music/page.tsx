import Link from "next/link";

export default function MusicPage() {
  return (
    <main className="world-page music-page">
      <div className="stars stars-a" />
      <div className="stars stars-b" />
      <div className="pixel-grid" />
      <div className="scanlines" />

      <Link className="back-link" href="/">
        &lt; Sophie-verse
      </Link>

      <section className="world-hero" aria-labelledby="music-title">
        <div className="world-orb music-orb" />
        <h1 id="music-title">Music</h1>
        <p className="world-copy">
          Sound worlds, playlists, live notes, favorite tracks, and the songs
          orbiting Sophie&apos;s day.
        </p>
      </section>

      <section className="quest-row" aria-label="Music entries">
        <article>
          <span>Playlists</span>
          <strong>Unlocked</strong>
        </article>
        <article>
          <span>Live Notes</span>
          <strong>Loading</strong>
        </article>
        <article>
          <span>Sound Worlds</span>
          <strong>Queued</strong>
        </article>
      </section>
    </main>
  );
}
