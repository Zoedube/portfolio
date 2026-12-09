import { useEffect, useState } from "react";

const projects = [
  { slug:"aeroguard", number:"01", name:"AeroGuard", category:"Aviation · Safety technology", intro:"A connected safety platform designed to help teams see, assess and respond to incidents with greater clarity.", contribution:"Contributed to frontend development across the AeroGuard experience. The public website is used here as the visual reference for the wider platform, including its companion mobile application.", role:"Frontend development", stack:["React","TypeScript","Tailwind CSS","React Native"], url:"https://www.aeroguard.co.za/", visual:"site", overview:"AeroGuard brings together a public-facing platform and connected operational experiences for safety and response workflows.", work:["Contributed to frontend development across the product experience.","Worked within a product environment spanning web and mobile.","Focused on clear, usable interfaces for information-rich workflows."], note:"The companion mobile app is live, but does not have a public web URL. This portfolio uses the public AeroGuard website as its visual reference rather than presenting an invented app screenshot." },
  { slug:"esurity", number:"02", name:"eSurity", category:"Financial services · Compliance", intro:"Digital experiences for financial services, policy administration and compliance workflows.", contribution:"Worked on the public website redesign and role-based QA, Admin and Finance experiences, including audit, reporting, payment and policy workflows.", role:"Frontend development", stack:["React","TypeScript","REST APIs"], url:"https://esurity.co.za/", visual:"site", overview:"The public website introduces eSurity's financial services offering. My contribution also extended into internal role-based experiences that are not publicly accessible.", work:["Contributed to the website redesign.","Worked across QA, Admin and Finance user experiences.","Supported interface workflows for audit, reporting, payments and policies."], note:"Internal dashboard screens are not shown because they are not publicly accessible." },
  { slug:"adk-erp", number:"03", name:"ADK ERP", category:"Enterprise · Internal platform", intro:"An internal enterprise resource planning initiative supporting connected business operations.", contribution:"Contributed to the development of an internal ERP system, including Microsoft Entra sign-in integration.", role:"Frontend development", stack:["React","TypeScript","Microsoft Entra"], url:null, visual:"concept", overview:"A private internal platform. The visual below is an illustrative representation of connected enterprise workflows, not a screenshot of the production system.", work:["Contributed to frontend development for an internal ERP initiative.","Worked with Microsoft Entra for user sign-in.","Kept implementation details and internal system information private."], note:"Private commercial work. No internal screenshots, source code, customer data or operational details are published." },
  { slug:"aris-brokers", number:"04", name:"Aris Brokers", category:"Insurance · Digital platforms", intro:"A digital presence and portal experiences for an insurance and risk management business.", contribution:"Contributed to the public website and role-based broker and client portal experiences, with reusable interface components.", role:"Frontend development", stack:["React","TypeScript","Tailwind CSS"], url:"https://www.arisbrokers.co.za/", visual:"site", overview:"A public-facing insurance and risk management website alongside separate broker and client portal experiences.", work:["Contributed to the public website experience.","Worked on broker and client-facing portal interfaces.","Built reusable UI components for role-based workflows."], note:"The internal portals are not publicly accessible, so this page uses the public website as its visual reference." },
  { slug:"blackbird", number:"05", name:"Blackbird Beauty Spa", category:"Beauty & wellness · Booking operations", intro:"A digital experience for a beauty and wellness business, with public-facing discovery and internal booking operations.", contribution:"Developed the public website and admin functionality for technicians, receptionists and managers, including booking and revenue-tracking workflows.", role:"Frontend development", stack:["React","TypeScript","Tailwind CSS"], url:"https://www.blackbirdspa.co.za/", visual:"site", overview:"The public website brings together service discovery, treatment information, a 360° spa tour and booking links. My work also included internal operational experiences.", work:["Developed the public-facing website.","Worked on admin functionality for technicians, receptionists and managers.","Supported booking and revenue-tracking workflows."], note:"The live public website is shown here. Internal admin screens are not represented as public screenshots." },
  { slug:"mentormate", number:"06", name:"MentorMate", category:"Education · Mentorship", intro:"A mentorship platform built around guidance, knowledge-sharing and career development.", contribution:"Worked on responsive frontend experiences, with a focus on accessible interfaces and clear user journeys.", role:"Frontend development", stack:["React","JavaScript","CSS"], url:"https://www.mentormate.co.za/", visual:"site", overview:"A digital mentorship experience. The public website is used as the visual reference for this project.", work:["Contributed to responsive frontend features.","Focused on accessible interface patterns and clear user journeys.","Worked within a product experience centred on mentorship."], note:"The public website requires JavaScript to render. If the embedded preview is blocked, use the external website link." }
];

const skills = [
  {title:"Frontend",items:["React","TypeScript","JavaScript","HTML5","CSS3","Tailwind CSS"]},
  {title:"Mobile",items:["React Native"]},
  {title:"Backend & data",items:["Node.js","Express.js","REST APIs","MySQL"]},
  {title:"Tools & workflow",items:["Git","GitHub","Vercel","Railway","Postman","Figma"]}
];

function Arrow({diagonal=false}) {
  return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d={diagonal ? "M5 15 15 5M6 5h9v9" : "M3 10h13m-5-5 5 5-5 5"} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function Visual({project,compact=false}) {
  if (project.visual === "concept") return <div className={"project-visual concept-visual" + (compact ? " is-compact" : "")}>
    <div className="concept-orbit orbit-a"/><div className="concept-orbit orbit-b"/>
    <div className="concept-core"><span>ADK</span><small>ERP SYSTEM</small></div>
    <div className="concept-node node-a">People</div><div className="concept-node node-b">Operations</div><div className="concept-node node-c">Business</div>
    <span className="concept-caption">ILLUSTRATIVE WORKFLOW OVERVIEW</span>
  </div>;
  return <div className={"project-visual live-site-visual" + (compact ? " is-compact" : "")}>
    <iframe src={project.url} title={project.name + " public website preview"} loading="lazy" tabIndex="-1"/>
    <div className="site-preview-label"><span className="preview-live-dot"/> PUBLIC WEBSITE PREVIEW</div>
    <a className="preview-open" href={project.url} target="_blank" rel="noreferrer" aria-label={"Open " + project.name + " website"}><Arrow diagonal/></a>
  </div>;
}

function Card({project,onOpen}) {
  return <article className="project-card reveal">
    <button className="project-card-visual" onClick={() => onOpen("/work/" + project.slug)} aria-label={"View " + project.name + " case study"}>
      <Visual project={project} compact/><span className="project-number">{project.number}</span><span className="visual-zoom"><Arrow diagonal/></span>
    </button>
    <div className="project-card-copy"><div className="project-eyebrow">{project.category}</div><h3>{project.name}</h3>
      <p className="project-description">{project.intro}</p><p className="project-contribution">{project.contribution}</p>
      <div className="project-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
      <button className="project-link" onClick={() => onOpen("/work/" + project.slug)}>View case study <Arrow diagonal/></button>
    </div>
  </article>;
}

function Header({onNavigate}) {
  const [open,setOpen] = useState(false);
  const go = value => {setOpen(false);onNavigate(value);};
  return <header className="site-header">
    <button className="wordmark" onClick={() => go("/")} aria-label="Zoë home">z<span>.</span></button>
    <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}><span/><span/></button>
    <nav className={"main-nav" + (open ? " is-open" : "")} aria-label="Main navigation">
      <button onClick={() => go("/#work")}>Selected work</button><button onClick={() => go("/#about")}>About</button><button onClick={() => go("/#skills")}>Toolkit</button><button className="nav-contact" onClick={() => go("/#contact")}>Let's talk <Arrow diagonal/></button>
    </nav>
  </header>;
}

function Footer({onNavigate}) {
  return <footer className="site-footer section-wrap"><button className="wordmark" onClick={() => onNavigate("/")}>z<span>.</span></button><span>© {new Date().getFullYear()} Zoë. Made with intention.</span><div><a href="https://github.com/Zoedube" target="_blank" rel="noreferrer">GitHub <Arrow diagonal/></a><a href="mailto:zoerofhiwa11@gmail.com">Email <Arrow diagonal/></a></div></footer>;
}

function Home({onNavigate}) {
  return <main id="top">
    <section className="hero section-wrap">
      <div className="hero-meta"><span className="availability"><i/> Open to opportunities</span><span className="hero-location">Johannesburg, South Africa</span></div>
      <div className="hero-copy"><p className="eyebrow">SOFTWARE DEVELOPER · FRONTEND FOCUS</p><h1>Thoughtful digital<br/>experiences, <em>built with care.</em></h1>
        <div className="hero-bottom"><p className="hero-intro">I'm Zoë — a software developer who enjoys turning complex ideas into clear, useful and considered digital experiences.</p><button onClick={() => onNavigate("/#work")} className="text-link">Explore selected work <span>↓</span></button></div>
      </div>
      <div className="hero-art" aria-hidden="true"><div className="art-orbit art-orbit-one"/><div className="art-orbit art-orbit-two"/><div className="art-sun"/><div className="art-stem stem-one"/><div className="art-stem stem-two"/><div className="art-stem stem-three"/><div className="art-leaf leaf-one"/><div className="art-leaf leaf-two"/><div className="art-leaf leaf-three"/><span className="art-note">curiosity<br/>in practice</span></div>
      <div className="hero-footer"><span>REACT · TYPESCRIPT · REACT NATIVE</span><span>SCROLL TO DISCOVER <span className="scroll-line"/></span></div>
    </section>
    <section className="work-section section-wrap" id="work">
      <div className="section-heading"><div><p className="eyebrow">A SELECTION OF MY WORK</p><h2>Built for people.<br/><em>Made to be useful.</em></h2></div><p className="section-aside">A collection of commercial products and platforms I've contributed to across different industries.</p></div>
      <div className="projects-grid">{projects.map(project => <Card key={project.slug} project={project} onOpen={onNavigate}/>)}</div>
      <div className="work-note"><span>✳</span><p>Some projects are private commercial work. Public websites are shown where available; internal systems are represented with clearly labelled conceptual visuals to protect confidential information.</p></div>
    </section>
    <section className="about-section" id="about"><div className="section-wrap about-grid">
      <div className="about-title"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Curious by nature.<br/><em>Developer by craft.</em></h2><div className="about-stamp">DESIGN<br/>MEETS<br/>FUNCTION</div></div>
      <div className="about-copy"><p className="about-lead">I care about the details — how a product feels to use, how its pieces fit together, and whether it genuinely makes something easier for someone.</p><p>My experience is rooted in frontend development, with hands-on work across responsive websites, mobile applications, role-based dashboards and API-connected products. I enjoy collaborating with people, learning unfamiliar systems and finding practical ways to bring an idea to life.</p><p>I'm especially interested in thoughtful product development: understanding the problem before reaching for the feature, and building interfaces that make complex workflows feel simple.</p>
        <div className="experience-line"><span className="experience-dot"/><div><strong>Software Developer (Frontend)</strong><span>SKX Consulting · October 2025 – Present</span></div></div>
        <div className="education-line"><span className="education-label">EDUCATION</span><p><strong>Melsoft Academy</strong> · Software Engineering, 2024–2025<br/><strong>Code College Academy</strong> · Introduction to Coding in JavaScript, 2023</p></div>
      </div>
    </div></section>
    <section className="skills-section section-wrap" id="skills"><div className="section-heading skills-heading"><div><p className="eyebrow">MY TOOLKIT</p><h2>Tools I use to<br/><em>make things work.</em></h2></div><p className="section-aside">A practical toolkit across interface development, mobile, backend integration and day-to-day engineering workflows.</p></div>
      <div className="skills-grid">{skills.map((group,index) => <div className="skill-group" key={group.title}><span className="skill-index">0{index+1}</span><h3>{group.title}</h3><div className="skill-list">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>
      <div className="additional-experience"><span className="eyebrow">ADDITIONAL EXPERIENCE</span><p>IT operations and support · Cloud service monitoring · Azure sign-in investigations · Endpoint checks · Incident documentation</p></div>
    </section>
    <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><p className="eyebrow">HAVE A GOOD ONE IN MIND?</p><h2>Let's make<br/><em>something meaningful.</em></h2><div className="contact-bottom"><p>I'm always happy to connect about thoughtful products, interesting problems and opportunities to build.</p><a className="contact-button" href="mailto:zoerofhiwa11@gmail.com">Get in touch <Arrow diagonal/></a></div><div className="contact-links"><a href="mailto:zoerofhiwa11@gmail.com">Email <Arrow diagonal/></a><a href="https://github.com/Zoedube" target="_blank" rel="noreferrer">GitHub <Arrow diagonal/></a><span>© {new Date().getFullYear()} Zoë. Made with intention.</span></div></div></section>
  </main>;
}

function CaseStudy({project,onNavigate}) {
  return <main className="case-study">
    <div className="case-topline section-wrap"><button className="back-link" onClick={() => onNavigate("/#work")}>← Back to selected work</button><span>CASE STUDY / {project.number}</span></div>
    <section className="case-hero section-wrap"><p className="eyebrow">{project.category}</p><h1>{project.name}<span>.</span></h1><p className="case-intro">{project.intro}</p>
      <div className="case-meta"><div><span>MY ROLE</span><strong>{project.role}</strong></div><div><span>TECHNOLOGIES</span><strong>{project.stack.join(" · ")}</strong></div><div><span>PROJECT TYPE</span><strong>{project.url ? "Public + product work" : "Private commercial work"}</strong></div></div>
    </section>
    <section className="case-visual-wrap section-wrap"><Visual project={project}/></section>
    <section className="case-content section-wrap"><div className="case-content-main"><p className="eyebrow">THE PROJECT</p><h2>Making complex work<br/><em>feel more considered.</em></h2><p>{project.overview}</p><p>{project.contribution}</p></div>
      <aside className="case-aside"><span className="eyebrow">MY CONTRIBUTION</span><ul>{project.work.map(item => <li key={item}>{item}</li>)}</ul><div className="case-stack"><span className="eyebrow">TECH STACK</span><div className="project-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div></div></aside>
    </section>
    <div className="case-note section-wrap"><span>NOTE</span><p>{project.note}</p></div>
    <div className="case-next section-wrap"><button onClick={() => onNavigate("/#work")}>Explore more work <Arrow diagonal/></button>{project.url && <a href={project.url} target="_blank" rel="noreferrer">Visit public website <Arrow diagonal/></a>}</div>
  </main>;
}

function App() {
  const [path,setPath] = useState(window.location.pathname);
  const [hash,setHash] = useState(window.location.hash);
  const navigate = destination => {
    const parts = destination.split("#");
    const nextPath = parts[0] || "/";
    const nextHash = parts[1] ? "#" + parts[1] : "";
    window.history.pushState({},"",destination);
    setPath(nextPath);setHash(nextHash);window.scrollTo({top:0,behavior:"smooth"});
    if(nextHash) requestAnimationFrame(() => document.getElementById(nextHash.slice(1))?.scrollIntoView({behavior:"smooth"}));
  };
  useEffect(() => {
    const pop = () => {setPath(window.location.pathname);setHash(window.location.hash);};
    window.addEventListener("popstate",pop);return () => window.removeEventListener("popstate",pop);
  },[]);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}}),{threshold:0.12});
    document.querySelectorAll(".reveal").forEach(item => observer.observe(item));
    return () => observer.disconnect();
  },[path]);
  useEffect(() => {if(hash) requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({behavior:"smooth"}));},[hash,path]);
  const slug = path.startsWith("/work/") ? path.slice(6) : "";
  const project = projects.find(item => item.slug === slug);
  return <div className="site-shell"><Header onNavigate={navigate}/>{project ? <CaseStudy project={project} onNavigate={navigate}/> : <Home onNavigate={navigate}/>}<Footer onNavigate={navigate}/></div>;
}
export default App;
