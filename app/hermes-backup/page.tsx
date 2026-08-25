import type { Metadata } from "next";

const title = "Hermes Backup — Personal encrypted off-site backups";
const description =
  "How Hermes Backup uses Google Drive to store an encrypted, independently recoverable copy of personal system backups.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/hermes-backup" },
  openGraph: {
    title,
    description,
    url: "/hermes-backup",
    type: "website",
    images: [],
  },
  twitter: { card: "summary", title, description, images: [] },
};

export default function HermesBackupPage() {
  return (
    <main className="legalPage">
      <nav className="nav shell" aria-label="Main navigation">
        <a className="wordmark" href="/" aria-label="Dustin Shiers, home">
          DS<span>.</span>
        </a>
        <div className="navLinks">
          <a href="/">Portfolio</a>
          <a href="/hermes-backup/privacy">Privacy</a>
        </div>
      </nav>

      <article className="document shell">
        <p className="kicker">Personal infrastructure · OAuth application</p>
        <h1>Hermes Backup</h1>
        <p className="documentIntro">
          Hermes Backup is a private, personal-use automation that maintains an
          encrypted off-site copy of essential system backups in Google Drive.
          It is designed for resilience, verifiable recovery, and least-privilege
          access.
        </p>

        <div className="factGrid" aria-label="Application summary">
          <div>
            <span>Purpose</span>
            <strong>Encrypted off-site recovery</strong>
          </div>
          <div>
            <span>Availability</span>
            <strong>Private personal use</strong>
          </div>
          <div>
            <span>Drive access</span>
            <strong>Files created by the app</strong>
          </div>
        </div>

        <section>
          <h2>What the application does</h2>
          <p>
            The application copies encrypted Restic backup data from an existing
            primary repository into a dedicated Google Drive location. It also
            verifies that expected backup snapshots exist and supports periodic
            integrity and restore testing.
          </p>
        </section>

        <section>
          <h2>How Google Drive access is limited</h2>
          <p>
            Hermes Backup requests the Google Drive <code>drive.file</code>
            permission. This restricts it to files and folders created by the
            application; it does not browse or read unrelated documents already
            in the account.
          </p>
        </section>

        <section>
          <h2>How backup data is protected</h2>
          <p>
            Backup contents and metadata are encrypted by Restic before being
            stored in Google Drive. The repository password and Google OAuth
            credentials are kept separately on the owner’s private system and
            are not included in this website or its source code.
          </p>
        </section>

        <div className="documentLinks">
          <a href="/hermes-backup/privacy">Privacy policy</a>
          <a href="/hermes-backup/terms">Terms of use</a>
        </div>
      </article>
    </main>
  );
}
