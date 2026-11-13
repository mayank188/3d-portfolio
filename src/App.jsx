import { useEffect, useState } from "react";
import EclipseScene from "./components/EclipseScene";
import portfolio from "./data/portfolio";
import "./App.css";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "open-source", label: "Open Source" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

function Section({ id, number, label, title, children, className = "" }) {
  return (
    <section
      className={`portfolio-section ${id}-section ${className}`}
      id={id}
      data-portfolio-section
      aria-labelledby={`${id}-title`}
    >
      <div className="section-content" data-reveal>
        <p className="section-kicker">
          <span>{number}</span>
          <i aria-hidden="true" />
          {label}
        </p>
        <h2 id={`${id}-title`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sectionNodes = sections
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    if (!("IntersectionObserver" in window)) {
      const updateActiveSection = () => {
        const current = sectionNodes
          .filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.45)
          .pop();
        if (current) setActiveSection(current.id);
      };
      window.addEventListener("scroll", updateActiveSection, { passive: true });
      updateActiveSection();
      return () => window.removeEventListener("scroll", updateActiveSection);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-34% 0px -54% 0px", threshold: [0, 0.2, 0.5, 0.8] },
    );

    sectionNodes.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealNodes = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      revealNodes.forEach((node) => node.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealNodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const navigateTo = (event, id) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    window.history.replaceState(null, "", `#${id}`);
    setMenuOpen(false);
  };

  return (
    <>
      <EclipseScene />
      <header className="site-header">
        <a className="brand" href="#home" onClick={(event) => navigateTo(event, "home")}>
          <span className="brand-mark" aria-hidden="true">M</span>
          <span>{portfolio.name}<small>DEVELOPER PORTFOLIO</small></span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={activeSection === section.id ? "active" : ""}
              aria-current={activeSection === section.id ? "location" : undefined}
              onClick={(event) => navigateTo(event, section.id)}
            >
              {section.label}
            </a>
          ))}
        </nav>

        <button
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span />
          <span />
        </button>
      </header>

      <nav
        className="mobile-nav"
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        <span className="mobile-nav-label">JOURNEY INDEX</span>
        {sections.map((section, index) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={activeSection === section.id ? "active" : ""}
            aria-current={activeSection === section.id ? "location" : undefined}
            onClick={(event) => navigateTo(event, section.id)}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {section.label}
            <b aria-hidden="true">↗</b>
          </a>
        ))}
      </nav>

      <main>
        <section
          className="portfolio-section home-section"
          id="home"
          data-portfolio-section
          aria-labelledby="home-title"
        >
          <div className="section-content home-content" data-reveal>
            <p className="section-kicker">
              <span>01</span><i aria-hidden="true" />{portfolio.hero.eyebrow}
            </p>
            <h1 id="home-title">
              {portfolio.name}
              <span>{portfolio.title.split("|")[1].trim()}</span>
            </h1>
            <p className="home-summary">{portfolio.summary}</p>
            <div className="home-actions">
              <a className="primary-link" href="#projects" onClick={(event) => navigateTo(event, "projects")}>
                Explore projects <span aria-hidden="true">↘</span>
              </a>
              <a className="secondary-link" href="#contact" onClick={(event) => navigateTo(event, "contact")}>
                Get in touch
              </a>
            </div>
            <div className="home-facts">
              <span>{portfolio.hero.status.location}</span>
              <span>{portfolio.hero.status.education}</span>
              <span>{portfolio.hero.status.certification}</span>
            </div>
          </div>
          <span className="home-coordinate">{portfolio.location}</span>
        </section>

        <Section id="about" number="02" label="About" title={portfolio.about.title}>
          <div className="about-layout">
            <div className="about-narrative">
              <p className="section-lead">{portfolio.summary}</p>
              <ul className="achievement-list" aria-label="Achievements">
                {portfolio.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </div>
            <div className="about-metrics">
              <p className="orbit-label">PROFILE / FIELD NOTES</p>
              <div className="stat-line">
                {portfolio.about.stats.map((stat) => (
                  <div className="stat-item" key={stat.label}>
                    <strong>{stat.value}{stat.suffix || ""}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="services" number="03" label="Services" title="Ways I can contribute">
          <div className="service-grid">
            {portfolio.roles.map((role, index) => (
              <article className="service-item" key={role.title}>
                <span className="item-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{role.title}</h3>
                <p>{role.description}</p>
                <div className="tag-row">
                  {role.tools.map((tool) => <span className="tag" key={tool}>{tool}</span>)}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" number="04" label="Experience" title="Work in practice">
          <div className="timeline">
            {portfolio.experience.map((experience) => (
              <article className="timeline-item" key={`${experience.company}-${experience.role}`}>
                <div className="timeline-heading">
                  <div>
                    <p className="item-index">{experience.period}</p>
                    <h3>{experience.role}</h3>
                    <p className="company-name">{experience.company}</p>
                  </div>
                  <span className="status-mark">INTERNSHIP</span>
                </div>
                <ul className="detail-list">
                  {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                <div className="tag-row">
                  {experience.tools.map((tool) => <span className="tag" key={tool}>{tool}</span>)}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" number="05" label="Skills" title="Tools for the journey">
          <div className="skill-groups">
            {portfolio.skills.map((group) => (
              <div className="skill-group" key={group.group}>
                <h3>{group.group}</h3>
                <div className="tag-row">
                  {group.items.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" number="06" label="Projects" title="Selected work">
          <div className="project-list">
            {portfolio.projects.map((project, index) => (
              <article className="project-item" key={project.title}>
                <div className="project-preview">
                  <span className="preview-index">
                    PROJECT / {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="preview-orbit" aria-hidden="true" />
                  <h3>{project.title}</h3>
                  <span className="preview-type">
                    {project.placeholder ? "PROJECT DETAILS PENDING" : "SELECTED BUILD"}
                  </span>
                </div>
                <div className="project-copy">
                  <div className="project-context">
                    <span className="item-index">{String(index + 1).padStart(2, "0")}</span>
                    {project.categories?.map((category) => (
                      <span className="project-category" key={category}>{category}</span>
                    ))}
                  </div>
                  <p>
                    {project.placeholder
                      ? "Project details have not been added to the portfolio source."
                      : project.description}
                  </p>
                  {!project.placeholder && (
                    <div className="tag-row">
                      {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                    </div>
                  )}
                  <a className="project-link" href={project.url} target="_blank" rel="noreferrer">
                    Open project <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="certifications" number="07" label="Certifications" title="Learning, recognized">
          <div className="credential-list">
            {portfolio.certifications.map((certification, index) => (
              <article className="credential-item" key={certification.name}>
                <span className="credential-seal" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{certification.name}</h3>
                  <p>{certification.issuer}</p>
                </div>
                {certification.url && (
                  <a href={certification.url} target="_blank" rel="noreferrer">
                    View <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="open-source" number="08" label="Open Source" title="Built in the open">
          <div className="open-source-list">
            {portfolio.openSource.map((contribution) => (
              <article className="open-source-item" key={contribution.name}>
                <div className="contribution-route" aria-hidden="true">
                  <span className="route-node" />
                  <span className="route-line" />
                  <span className="route-node route-node-end">↗</span>
                  <small>PULL REQUEST / MERGED</small>
                </div>
                <div>
                  <p className="item-index">{contribution.status}</p>
                  <h3>{contribution.name}</h3>
                  <p>{contribution.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" number="09" label="Education" title="Learning foundations">
          <div className="education-list">
            {portfolio.education.map((education, index) => (
              <article className="education-item" key={`${education.institution}-${education.program}`}>
                <span className="item-index">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p className="education-period">{education.period}</p>
                  <h3>{education.program}</h3>
                  <p>{education.institution}</p>
                  <strong>{education.result}</strong>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" number="10" label="Contact" title="Let’s build something">
          <p className="section-lead">
            Have an idea or collaboration in mind? Reach out using the contact details below.
          </p>
          <a className="contact-cta" href={`mailto:${portfolio.email}`}>
            Start a conversation <span aria-hidden="true">↗</span>
          </a>
          <div className="contact-grid">
            <a href={`mailto:${portfolio.email}`}>
              <span>Email</span><strong>{portfolio.email}</strong><b aria-hidden="true">↗</b>
            </a>
            <a href={`tel:${portfolio.phone.replace(/[^\d+]/g, "")}`}>
              <span>Phone</span><strong>{portfolio.phone}</strong><b aria-hidden="true">↗</b>
            </a>
            <a href={portfolio.social.linkedIn} target="_blank" rel="noreferrer">
              <span>LinkedIn</span><strong>Connect professionally</strong><b aria-hidden="true">↗</b>
            </a>
            <div className="contact-location">
              <span>Location</span><strong>{portfolio.location}</strong>
            </div>
          </div>
          <footer className="site-footer">
            <span>{portfolio.name}</span>
            <span>Frontend &amp; Backend Developer</span>
            <a href="#home" onClick={(event) => navigateTo(event, "home")}>Back to home ↑</a>
          </footer>
        </Section>
      </main>
    </>
  );
}

export default App;