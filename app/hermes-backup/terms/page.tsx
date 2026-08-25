import type { Metadata } from "next";

const title = "Terms of Use — Hermes Backup";
const description = "Terms governing the private personal-use Hermes Backup application.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/hermes-backup/terms" },
  openGraph: {
    title,
    description,
    url: "/hermes-backup/terms",
    type: "article",
    images: [],
  },
  twitter: { card: "summary", title, description, images: [] },
};

export default function TermsPage() {
  return (
    <main className="legalPage">
      <nav className="nav shell" aria-label="Main navigation">
        <a className="wordmark" href="/" aria-label="Dustin Shiers, home">
          DS<span>.</span>
        </a>
        <div className="navLinks">
          <a href="/hermes-backup">Hermes Backup</a>
          <a href="/hermes-backup/privacy">Privacy</a>
        </div>
      </nav>

      <article className="document shell">
        <p className="kicker">Effective August 24, 2026</p>
        <h1>Terms of use</h1>
        <p className="documentIntro">
          Hermes Backup is private software maintained for the owner’s personal
          backup and recovery needs. It is not a commercial product or a service
          offered to the public.
        </p>

        <section>
          <h2>Authorized use</h2>
          <p>
            Use is limited to accounts and systems explicitly controlled by the
            application owner. No third party is granted a right to access or
            operate the application.
          </p>
        </section>

        <section>
          <h2>No warranty</h2>
          <p>
            The application is provided for personal use as-is, without
            warranties or guarantees. Backup health is independently monitored
            and recovery is periodically tested, but no system can guarantee
            against every form of data loss.
          </p>
        </section>

        <section>
          <h2>Changes</h2>
          <p>
            These terms and the application’s operating behavior may be updated
            as the backup architecture evolves. The effective date above will be
            updated when material changes are made.
          </p>
        </section>

        <div className="documentLinks">
          <a href="/hermes-backup">Application homepage</a>
          <a href="/hermes-backup/privacy">Privacy policy</a>
        </div>
      </article>
    </main>
  );
}
