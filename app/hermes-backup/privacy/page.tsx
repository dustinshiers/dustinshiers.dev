import type { Metadata } from "next";

const title = "Privacy Policy — Hermes Backup";
const description =
  "Privacy policy for the personal Hermes Backup Google Drive integration.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/hermes-backup/privacy" },
  openGraph: {
    title,
    description,
    url: "/hermes-backup/privacy",
    type: "article",
    images: [],
  },
  twitter: { card: "summary", title, description, images: [] },
};

export default function PrivacyPage() {
  return (
    <main className="legalPage">
      <nav className="nav shell" aria-label="Main navigation">
        <a className="wordmark" href="/" aria-label="Dustin Shiers, home">
          DS<span>.</span>
        </a>
        <div className="navLinks">
          <a href="/hermes-backup">Hermes Backup</a>
          <a href="/">Portfolio</a>
        </div>
      </nav>

      <article className="document shell">
        <p className="kicker">Effective August 24, 2026</p>
        <h1>Privacy policy</h1>
        <p className="documentIntro">
          Hermes Backup is a private application operated by Dustin Shiers for
          personal backup and disaster-recovery purposes. It is not offered as
          a public service.
        </p>

        <section>
          <h2>Google data accessed</h2>
          <p>
            The application requests the Google Drive <code>drive.file</code>
            scope. This permits it to create, read, update, and manage only the
            Drive files and folders it creates for the backup repository. It
            does not request access to unrelated Drive content.
          </p>
        </section>

        <section>
          <h2>How the data is used</h2>
          <p>
            Google Drive access is used exclusively to create and maintain an
            encrypted off-site Restic repository, confirm copied backup
            snapshots, perform integrity checks, and test recovery. Google user
            data is not used for advertising, profiling, analytics, or training
            machine-learning models.
          </p>
        </section>

        <section>
          <h2>Storage and security</h2>
          <p>
            Backup data is encrypted before upload. The OAuth refresh token is
            stored in an encrypted, access-restricted configuration on the
            owner’s private server. Credentials are not committed to public
            source control or included in operational logs.
          </p>
        </section>

        <section>
          <h2>Sharing and disclosure</h2>
          <p>
            Google user data and OAuth credentials are not sold, rented, or
            shared with third parties. Data may be disclosed only when required
            by applicable law.
          </p>
        </section>

        <section>
          <h2>Retention and deletion</h2>
          <p>
            Encrypted backup files are retained according to the owner’s backup
            retention policy. They may be deleted from Google Drive when no
            longer required. Revoking the application’s access prevents future
            access but does not itself delete existing encrypted backup files.
          </p>
        </section>

        <section>
          <h2>Control and revocation</h2>
          <p>
            Access can be reviewed or revoked at any time from the connected-app
            controls in the owner’s Google Account. Questions may be directed to
            the support address displayed on the Google OAuth consent screen.
          </p>
        </section>

        <section>
          <h2>Google API Services User Data Policy</h2>
          <p>
            Hermes Backup’s use and transfer of information received from Google
            APIs adheres to the Google API Services User Data Policy, including
            its Limited Use requirements.
          </p>
        </section>

        <div className="documentLinks">
          <a href="/hermes-backup">Application homepage</a>
          <a href="/hermes-backup/terms">Terms of use</a>
        </div>
      </article>
    </main>
  );
}
