import { useState } from "react";

const projects = [
  {
    number: "01",
    name: "AeroGuard",
    category: "Aviation · Safety technology",
    description:
      "A digital platform focused on aviation and environmental safety, bringing operational information into a clearer, more usable experience.",
    contribution:
      "Contributed to frontend development across the AeroGuard project. Explore the public platform and its companion mobile application below.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    link: "https://www.aeroguard.co.za/",
    linkLabel: "Visit website",
    tone: "sage",
    preview: "aviation",
  },
  {
    number: "02",
    name: "eSurity",
    category: "Compliance · Audit management",
    description:
      "A compliance and auditing platform supporting quality assurance, policy management and financial workflows.",
    contribution:
      "Worked on the website redesign and role-based QA, Admin and Finance experiences, including audit, reporting, payment and policy workflows.",
    stack: ["React", "TypeScript", "REST APIs"],
    link: "https://esurity.co.za/",
    linkLabel: "Visit website",
    tone: "blue",
    preview: "compliance",
  },
  {
    number: "03",
    name: "ADK ERP",
    category: "Enterprise · Internal platform",
    description:
      "An internal enterprise resource planning initiative designed around business operations and connected workflows.",
    contribution:
      "Contributed to the development of an internal ERP system. This is a private commercial project, so implementation details and source code are not publicly shared.",
    stack: ["React", "TypeScript", "Microsoft Entra"],
    link: null,
    linkLabel: "Private project",
    tone: "clay",
    preview: "erp",
  },
  {
    number: "04",
    name: "Aris Brokers",
    category: "Insurance · Client portals",
    description:
      "A modern digital presence for an insurance and risk management business, with experiences for both brokers and clients.",
    contribution:
      "Helped modernise the public website and develop secure, role-based broker and client portal dashboards with reusable interface components.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    link: "https://www.arisbrokers.co.za/",
    linkLabel: "Visit website",
    tone: "sand",
    preview: "brokers",
  },
  {
    number: "05",
    name: "Blackbird",
    category: "Beauty & wellness · Booking operations",
    description:
      "A booking and operations platform supporting a beauty and wellness business across its public and internal experiences.",
    contribution:
      "Developed the public website and admin functionality for technicians, receptionists and managers, including booking and revenue-tracking workflows.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    link: "https://www.blackbirdspa.co.za/",
    linkLabel: "Visit website",
    tone: "rose",
    preview: "blackbird",
  },
  {
    number: "06",
    name: "MentorMate",
    category: "Education · Mentorship",
    description:
      "A mentorship platform connecting students and professionals through guidance, knowledge-sharing and career development.",
    contribution:
      "Developed and maintained responsive frontend features, focusing on accessible interfaces and clear user journeys.",
    stack: ["React", "Tailwind CSS"],
    link: "https://www.mentormate.co.za/",
    linkLabel: "Visit website",
    tone: "lilac",
    preview: "mentor",
  },
];

const skills = [
  { title: "Frontend", items: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Mobile", items: ["React Native"] },
  { title: "Backend & data", items: ["Node.js", "Express.js", "REST APIs", "MySQL"] },
  { title: "Tools & workflow", items: ["Git", "GitHub", "Vercel", "Railway", "Postman", "Figma"] },
];

function ArrowUpRight({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Preview({ type, tone }) {
  return (
    <div className={`project-preview preview-${tone}`} aria-hidden="true">
      <div className="preview-window">
        <div className="preview-topbar">
          <span className="preview-dot" /><span className="preview-dot" /><span className="preview-dot" />
          <span className="preview-topline" />
        </div>
        <div className="preview-content">
          <div className="preview-sidebar">
            <span className="preview-mark" />
            <i /><i /><i /><i />
          </div>
          <div className="preview-main">
            <div className="preview-heading">
              <span className="preview-heading-line" />
              <span className="preview-pill" />
            </div>
            <div className={`preview-visual preview-visual-${type}`}>
              {type === "aviation" && (
                <>
                  <div className="radar-ring radar-one" /><div className="radar-ring radar-two" />
                  <span className="radar-point point-one" /><span className="radar-point point-two" />
                  <span className="radar-route" />
                </>
              )}
              {type === "compliance" && (
                <>
                  <div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /></div>
                  <div className="chart-line" />
                </>
              )}
              {type === "erp" && (
                <>
                  <div className="erp-block erp-block-one" /><div className="erp-block erp-block-two" /><div className="erp-block erp-block-three" />
                  <div className="erp-row" /><div className="erp-row short" />
                </>
              )}
              {type === "brokers" && (
                <>
                  <div className="broker-card"><span /><i /><i /></div>
                  <div className="broker-card broker-card-small"><span /><i /></div>
                </>
              )}
              {type === "blackbird" && (
                <>
                  <div className="spa-photo-shape" /><div className="spa-card"><i /><i /><i /></div>
                </>
              )}
              {type === "mentor" && (
                <>
                  <div className="mentor-orbit orbit-one" /><div className="mentor-orbit orbit-two" />
                  <span className="mentor-core" /><span className="mentor-node node-one" /><span className="mentor-node node-two" />
                </>
              )}
            </div>
            <div className="preview-data-row"><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <span className="preview-caption">{type === "aviation" ? "LIVE OPERATIONS" : type === "compliance" ? "COMPLIANCE OVERVIEW" : type === "erp" ? "CONNECTED WORKFLOWS" : type === "brokers" ? "CLIENT PORTAL" : type === "blackbird" ? "BOOKING STUDIO" : "MENTORSHIP SPACE"}</span>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-visual">
        <Preview type={project.preview} tone={project.tone} />
        <span className="project-number">{project.number}</span>
      </div>
      <div className="project-card-copy">
        <div className="project-eyebrow">{project.category}</div>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <p className="project-contribution">{project.contribution}</p>
        <div className="project-tags">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
        {project.link ? (
          <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
            {project.linkLabel}<ArrowUpRight />
          </a>
        ) : (
          <span className="project-private"><span />{project.linkLabel} · Details on request</span>
        )}
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a href="#top" className="wordmark" onClick={closeMenu} aria-label="Zoë — home">z<span>.</span></a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          <span /><span />
        </button>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Toolkit</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>Let's talk <ArrowUpRight /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-meta">
            <span className="availability"><i /> Open to opportunities</span>
            <span className="hero-location">Johannesburg, South Africa</span>
          </div>
          <div className="hero-copy">
            <p className="eyebrow">SOFTWARE DEVELOPER · FRONTEND FOCUS</p>
            <h1>Thoughtful digital<br />experiences, <em>built with care.</em></h1>
            <div className="hero-bottom">
              <p className="hero-intro">I'm Zoë — a software developer who enjoys turning complex ideas into clear, useful and considered digital experiences.</p>
              <a href="#work" className="text-link">Explore selected work <span>↓</span></a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-orbit art-orbit-one" />
            <div className="art-orbit art-orbit-two" />
            <div className="art-sun" />
            <div className="art-stem stem-one" /><div className="art-stem stem-two" /><div className="art-stem stem-three" />
            <div className="art-leaf leaf-one" /><div className="art-leaf leaf-two" /><div className="art-leaf leaf-three" />
            <span className="art-note">curiosity<br />in practice</span>
          </div>
          <div className="hero-footer">
            <span>REACT · TYPESCRIPT · REACT NATIVE</span>
            <span>SCROLL TO DISCOVER <span className="scroll-line" /></span>
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A SELECTION OF MY WORK</p>
              <h2>Built for people.<br /><em>Made to be useful.</em></h2>
            </div>
            <p className="section-aside">A collection of commercial products and platforms I've contributed to across different industries.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
          </div>
          <div className="work-note"><span>✳</span><p>Some projects are private commercial work. Where source code or internal product details are confidential, I've kept the case study high-level and focused on my contribution.</p></div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap about-grid">
            <div className="about-title">
              <p className="eyebrow">A LITTLE ABOUT ME</p>
              <h2>Curious by nature.<br /><em>Developer by craft.</em></h2>
              <div className="about-stamp">DESIGN<br />MEETS<br />FUNCTION</div>
            </div>
            <div className="about-copy">
              <p className="about-lead">I care about the details — how a product feels to use, how its pieces fit together, and whether it genuinely makes something easier for someone.</p>
              <p>My experience is rooted in frontend development, with hands-on work across responsive websites, mobile applications, role-based dashboards and API-connected products. I enjoy collaborating with people, learning unfamiliar systems and finding practical ways to bring an idea to life.</p>
              <p>I'm especially interested in thoughtful product development: understanding the problem before reaching for the feature, and building interfaces that make complex workflows feel simple.</p>
              <div className="experience-line">
                <span className="experience-dot" />
                <div><strong>Software Developer (Frontend)</strong><span>SKX Consulting · October 2025 – Present</span></div>
              </div>
              <div className="education-line">
                <span className="education-label">EDUCATION</span>
                <p><strong>Melsoft Academy</strong> · Software Engineering, 2024–2025<br /><strong>Code College Academy</strong> · Introduction to Coding in JavaScript, 2023</p>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section section-wrap" id="skills">
          <div className="section-heading skills-heading">
            <div><p className="eyebrow">MY TOOLKIT</p><h2>Tools I use to<br /><em>make things work.</em></h2></div>
            <p className="section-aside">A practical toolkit across interface development, mobile, backend integration and day-to-day engineering workflows.</p>
          </div>
          <div className="skills-grid">
            {skills.map((group, index) => (
              <div className="skill-group" key={group.title}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <div className="skill-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            ))}
          </div>
          <div className="additional-experience">
            <span className="eyebrow">ADDITIONAL EXPERIENCE</span>
            <p>IT operations and support · Cloud service monitoring · Azure sign-in investigations · Endpoint checks · Incident documentation</p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <p className="eyebrow">HAVE A GOOD ONE IN MIND?</p>
            <h2>Let's make<br /><em>something meaningful.</em></h2>
            <div className="contact-bottom">
              <p>I'm always happy to connect about thoughtful products, interesting problems and opportunities to build.</p>
              <a className="contact-button" href="mailto:zoerofhiwa11@gmail.com">Get in touch <ArrowUpRight /></a>
            </div>
            <div className="contact-links">
              <a href="mailto:zoerofhiwa11@gmail.com">Email <ArrowUpRight /></a>
              <a href="https://github.com/Zoedube" target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
              <a href="https://www.arisbrokers.co.za/" target="_blank" rel="noreferrer">Selected live work <ArrowUpRight /></a>
              <span>© {new Date().getFullYear()} Zoë. Made with intention.</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
