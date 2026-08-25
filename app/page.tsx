const projects = [
  {
    eyebrow: "Personal AI",
    title: "Hermes",
    description:
      "An always-on assistant environment exploring reliable automation, local models, and careful operational safeguards.",
    status: "In active development",
  },
  {
    eyebrow: "Infrastructure",
    title: "Backup engineering",
    description:
      "Layered, encrypted backups with health checks, restore testing, and human-readable failure reporting.",
    status: "Operational",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="Dustin Shiers, home">
          DS<span>.</span>
        </a>
        <div className="navLinks">
          <a href="#work">Work</a>
          <a href="/hermes-backup">Hermes Backup</a>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="heroCopy">
          <p className="kicker">Systems · AI · Automation</p>
          <h1>
            Building useful systems that are <em>calm under pressure.</em>
          </h1>
          <p className="lede">
            I’m Dustin Shiers. I build practical AI workflows, resilient
            infrastructure, and thoughtful automations that make complicated
            technology easier to trust.
          </p>
          <a className="textLink" href="#work">
            Explore selected work <span aria-hidden="true">↘</span>
          </a>
        </div>
        <div className="signalCard" aria-label="Current focus">
          <div className="signalHeader">
            <span className="pulse" />
            Current focus
          </div>
          <p>Intelligent model routing</p>
          <span>
            Choosing between local and cloud AI based on task complexity,
            availability, and operator intent.
          </span>
          <div className="signalFooter">
            <span>LOCAL</span>
            <i aria-hidden="true" />
            <span>CLOUD</span>
          </div>
        </div>
      </section>

      <section className="work shell" id="work">
        <div className="sectionHeading">
          <p className="kicker">Selected work</p>
          <h2>Built to be understood, operated, and recovered.</h2>
        </div>
        <div className="projectGrid">
          {projects.map((project, index) => (
            <article className="projectCard" key={project.title}>
              <div className="projectIndex">0{index + 1}</div>
              <p className="eyebrow">{project.eyebrow}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="projectStatus">
                <span aria-hidden="true" /> {project.status}
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer shell">
        <p>© {new Date().getFullYear()} Dustin Shiers</p>
        <p>Built with curiosity and a bias toward reliability.</p>
      </footer>
    </main>
  );
}
