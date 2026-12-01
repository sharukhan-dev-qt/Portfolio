import React, { useState } from "react";
import {
  FiArrowUpRight,
  FiMail,
  FiMapPin,
  FiPhone,
  FiLinkedin,
  FiGithub,
  FiMenu,
  FiX,
  FiDownload,
  FiCheck,
} from "react-icons/fi";
import myImg from "../assets/myimg.jpeg";

const experience = [
  {
    company: "Noqoody Payment Services",
    role: "Full Stack Engineer",
    period: "Aug 2024 — Present",
    location: "Doha, Qatar",
    highlights: [
      "Modernized 3 Angular applications into React + Vite, cutting load time from 12s to 3s.",
      "Secured two consecutive PCI DSS certification cycles across the full payment stack.",
      "Built role-based merchant, audit, and payment administration portals.",
    ],
  },
  {
    company: "Ablelyf",
    role: "Full Stack Developer",
    period: "Jan 2024 — Aug 2024",
    location: "Doha, Qatar",
    highlights: [
      "Architected a MERN and Next.js autism screening SaaS platform.",
      "Integrated Python AI/ML services and real-time Node.js notifications.",
      "Mentored developers and improved CI/CD release velocity.",
    ],
  },
  {
    company: "Adrenalin eSystems",
    role: "Client-Facing Engineer",
    period: "Jun 2022 — Jul 2023",
    location: "India",
    highlights: [
      "Reduced customer defect tickets by 30% through UI and validation improvements.",
      "Earned Customer WOW Champion recognition 6 times.",
      "Delivered secure migrations and updates with zero critical downtime.",
    ],
  },
];

const skills = [
  { name: "C# / .NET 8", group: "Backend" },
  { name: "ASP.NET Core", group: "Backend" },
  { name: "Microservices", group: "Backend" },
  { name: "React / TypeScript", group: "Frontend" },
  { name: "Next.js / Vite", group: "Frontend" },
  { name: "Tailwind CSS", group: "Frontend" },
  { name: "SQL Server", group: "Data" },
  { name: "MongoDB", group: "Data" },
  { name: "SSIS", group: "Data" },
  { name: "Azure / Docker", group: "Cloud" },
  { name: "Kubernetes", group: "Cloud" },
  { name: "Azure DevOps", group: "Cloud" },
];

const projects = [
  {
    index: "01",
    title: "Payment Gateway Engine",
    description:
      "Secure transaction processing for MPGS and CyberSource with authorization, settlement, fraud, and clearing workflows.",
    tags: ["MPGS", "CyberSource", "React", "ASP.NET"],
  },
  {
    index: "02",
    title: "Debit & Credit Acquiring",
    description:
      "Card acquisition services supporting tokenization, merchant reconciliation, payment processing, and clearing.",
    tags: [".NET Core", "C#", "SQL Server", "REST APIs"],
  },
  {
    index: "03",
    title: "Enterprise Payment Portals",
    description:
      "Three role-based portals for merchant operations, audits, and payment administration with real-time transaction controls.",
    tags: ["React", "RBAC", "Microservices", "MongoDB"],
  },
];

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.get("name")}`);
    const body = encodeURIComponent(
      `${form.get("message")}\n\nFrom: ${form.get("name")} (${form.get("email")})`
    );
    window.location.href = `mailto:sharukhan.asan.fullstack@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <a className="brand" href="#top" aria-label="Go to top">
          <span>SK</span>
          <div>
            <strong>Sharuk Khan</strong>
            <small>Full-Stack Engineer</small>
          </div>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="nav-cta" href="mailto:sharukhan.asan.fullstack@gmail.com">
          Let&apos;s talk <FiArrowUpRight />
        </a>
      </header>

      <main id="top">
        <section className="hero section">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Banking · FinTech · Payments</div>
            <h1>
              Engineering secure
              <br />
              <em>financial systems.</em>
            </h1>
            <p className="hero-lede">
              Full-stack software engineer building resilient banking platforms,
              payment gateways, and scalable microservices across .NET and React.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#work">
                Explore my work <FiArrowUpRight />
              </a>
              <a
                className="text-button"
                href="/Sharukhan_FullStack_Developer.pdf"
                download
              >
                <FiDownload /> Download CV
              </a>
            </div>
            <div className="hero-meta">
              <div><strong>5+</strong><span>Years of experience</span></div>
              <div><strong>2×</strong><span>PCI DSS cycles</span></div>
              <div><strong>100M</strong><span>Daily records</span></div>
            </div>
          </div>

          <div className="hero-portrait">
            <div className="portrait-frame">
              <img src={myImg} alt="Sharuk Khan" />
              <div className="availability">
                <span className="status-dot" />
                Available for opportunities
              </div>
            </div>
            <div className="portrait-caption">
              <span>Based in</span>
              <strong>Doha, Qatar</strong>
            </div>
          </div>
        </section>

        <section className="ticker" aria-label="Core expertise">
          <div className="ticker-track">
            {["C# / .NET", "Microservices", "React", "Payment Systems", "SQL Server", "PCI DSS"].map((item) => (
              <span key={item}>{item}<b>◆</b></span>
            ))}
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-heading">
            <span>01 / About</span>
            <h2>From complex systems to <em>clear experiences.</em></h2>
          </div>
          <div className="about-grid">
            <p className="about-lead">
              I architect secure, high-throughput backend systems and modern web
              experiences for banking and fintech organisations.
            </p>
            <div className="about-detail">
              <p>
                With hands-on experience across distributed microservices,
                enterprise payment gateways, multi-tenant platforms, and AI-assisted
                workflows, I turn demanding technical requirements into reliable
                products that perform at scale.
              </p>
              <div className="proof-row">
                <div><FiCheck /><span>PCI DSS compliant delivery</span></div>
                <div><FiCheck /><span>Enterprise-grade architecture</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="experience section" id="experience">
          <div className="section-heading">
            <span>02 / Experience</span>
            <h2>Building across <em>industries.</em></h2>
          </div>
          <div className="experience-list">
            {experience.map((job, index) => (
              <article className="experience-item" key={job.company}>
                <div className="experience-number">0{index + 1}</div>
                <div className="experience-main">
                  <span className="experience-period">{job.period}</span>
                  <h3>{job.role}</h3>
                  <p className="company">{job.company} <span>· {job.location}</span></p>
                  <ul>
                    {job.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section">
          <div className="section-heading">
            <span>03 / Expertise</span>
            <h2>Technical <em>toolbox.</em></h2>
          </div>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-item" key={skill.name}>
                <span>{skill.group}</span>
                <strong>{skill.name}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="work section" id="work">
          <div className="section-heading heading-row">
            <div>
              <span>04 / Selected work</span>
              <h2>Systems that <em>move money.</em></h2>
            </div>
            <p>Banking and fintech solutions engineered for security, scale, and reliability.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-visual">
                  <span className="project-index">{project.index}</span>
                  <div className="system-mark">
                    <div className="system-ring ring-one" />
                    <div className="system-ring ring-two" />
                    <div className="system-core">SK</div>
                  </div>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-row">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-copy">
            <span className="contact-kicker">05 / Contact</span>
            <h2>Let&apos;s build something <em>remarkable.</em></h2>
            <p>
              Available for full-stack, backend, and fintech opportunities across Qatar and beyond.
            </p>
            <div className="contact-details">
              <a href="mailto:sharukhan.asan.fullstack@gmail.com"><FiMail /> sharukhan.asan.fullstack@gmail.com</a>
              <a href="tel:+97471740618"><FiPhone /> +974 71740618</a>
              <span><FiMapPin /> Doha, Qatar</span>
            </div>
            <div className="social-links">
              <a href="https://linkedin.com/in/sharukhan-fullstack-qatar/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FiLinkedin />
              </a>
              <a href="https://github.com/sharuksk" target="_blank" rel="noreferrer" aria-label="GitHub">
                <FiGithub />
              </a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input name="name" type="text" placeholder="Your name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder="you@company.com" required />
            </label>
            <label>
              Message
              <textarea name="message" rows="5" placeholder="Tell me about your project" required />
            </label>
            <button type="submit" className="primary-button">
              Send message <FiArrowUpRight />
            </button>
          </form>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span>SK</span>
          <strong>Sharuk Khan</strong>
        </a>
        <p>© 2026 Sharuk Khan. Built with care.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
};

export default Home;
