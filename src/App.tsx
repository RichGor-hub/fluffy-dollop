import { useEffect, useState } from 'react';

type Project = {
  id: string;
  index: string;
  category: string;
  name: string;
  headline: string;
  challenge: string;
  contribution: string[];
  technologies: string[];
  outcome: string;
};

const projects: Project[] = [
  {
    id: 'commerce', index: '01', category: 'E-commerce · Web & mobile', name: 'PigaGoodLook',
    headline: 'Connecting storefront experiences to dependable transaction data.',
    challenge: 'A commerce product needs consistent journeys across web and mobile, with product, inventory, user and transaction information moving reliably between the interface and backend.',
    contribution: [
      'Built web and mobile application features with React and React Native across Android, iOS and web.',
      'Designed PostgreSQL data structures for products, inventory, users and transaction records; used SQLite to support offline mobile functionality.',
      'Developed Node.js and Express REST APIs for application data, authentication and transaction workflows.',
      'Integrated client, API and database layers and deployed backend services to Linux-based VPS infrastructure.',
      'Optimised PostgreSQL queries, joins and indexes to improve database performance and response times.'
    ],
    technologies: ['React', 'React Native', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'SQLite', 'Linux VPS'],
    outcome: 'End-to-end commerce workflows spanning responsive interfaces, mobile functionality, backend APIs and structured transaction data.'
  },
  {
    id: 'booking', index: '02', category: 'Service discovery · Booking', name: 'Hair and Beauty',
    headline: 'Turning service discovery into bookable, connected journeys.',
    challenge: 'Customers need to discover services, understand availability and complete bookings and transactions without fragmented steps across the application.',
    contribution: [
      'Developed cross-platform React and React Native experiences for service discovery, booking, scheduling and transaction workflows.',
      'Built Node.js and Express services and REST APIs for booking operations, service availability and application logic.',
      'Designed PostgreSQL structures for users, services and transaction data.',
      'Implemented SQLite-backed offline functionality for mobile use when network connectivity was limited.',
      'Improved database performance by optimising joins, queries and indexes.'
    ],
    technologies: ['React', 'React Native', 'Node.js', 'Express', 'PostgreSQL', 'SQLite', 'Tailwind CSS', 'NativeWind'],
    outcome: 'Connected service discovery, availability, appointment scheduling and transaction processing across web and mobile workflows.'
  },
  {
    id: 'pga', index: '03', category: 'Mobile · Listings & reservations', name: 'PGA',
    headline: 'Making job listings and appointment availability accessible on mobile.',
    challenge: 'Users need current listings and clear booking availability, while the mobile app must stay connected to backend data and reservation workflows.',
    contribution: [
      'Developed a cross-platform React Native application for Android and iOS.',
      'Integrated REST APIs with a VPS-hosted backend for user profiles, application data, job listings and booking workflows.',
      'Implemented real-time data updates so job listings could be retrieved and refreshed dynamically.',
      'Built appointment-slot and reservation functionality, including availability management.',
      'Created reusable mobile components with React Native and NativeWind.'
    ],
    technologies: ['React Native', 'JavaScript', 'NativeWind', 'REST APIs', 'VPS', 'Mobile UI'],
    outcome: 'Mobile workflows for profiles, dynamic job listings, appointment availability and reservations connected to backend services.'
  },
  {
    id: 'quickfast', index: '04', category: 'Location technology · On-demand services', name: 'QuickFast',
    headline: 'Using location context to connect users with nearby providers.',
    challenge: 'A location-based service needs to understand where users are, identify nearby providers and connect discovery to bookings and payments.',
    contribution: [
      'Developed a React Native application using geolocation, mapping, proximity detection and service matching.',
      'Implemented real-time location tracking and proximity-based logic to identify available service providers.',
      'Built location-based search and matching workflows for nearby providers.',
      'Developed booking flows and integrated in-app payment functionality.',
      'Built Node.js backend services on a VPS and used MongoDB for user, trip, availability and transaction data.'
    ],
    technologies: ['React Native', 'Node.js', 'MongoDB', 'Geolocation', 'Maps APIs', 'REST APIs', 'Payments'],
    outcome: 'A location-aware mobile workflow connecting provider discovery, proximity matching, bookings and digital transactions.'
  }
];

const skills = [
  { title: 'Frontend engineering', note: 'Interfaces people use', items: ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { title: 'Mobile engineering', note: 'One product across devices', items: ['React Native', 'Expo', 'Android', 'iOS', 'NativeWind', 'SQLite'] },
  { title: 'Backend & APIs', note: 'Application logic and integration', items: ['Node.js', 'Express.js', 'REST APIs', 'Payment APIs', 'Facebook Graph API'] },
  { title: 'Data & persistence', note: 'Structured, reliable application data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'SQL'] },
  { title: 'Engineering tools', note: 'Build, collaborate and deploy', items: ['Git', 'GitHub', 'Linux', 'Docker', 'VPS', 'CI/CD'] },
  { title: 'Additional languages', note: 'Programming foundations', items: ['Python', 'Kotlin'] },
];

const experience = [
  { company: 'PigaGoodLook', role: 'Full-stack Engineer', dates: 'APR 2024 — JUN 2025', description: 'Full-stack web and mobile application development across commerce workflows.', bullets: ['React and React Native features across web, Android and iOS.', 'Node.js / Express REST APIs for application data, authentication and transactions.', 'PostgreSQL schema design and query optimisation; SQLite for offline mobile support.', 'Linux VPS deployment and maintenance of backend services.'] },
  { company: 'Hair and Beauty', role: 'Full-stack Engineer', dates: 'AUG 2023 — FEB 2024', description: 'Cross-platform service discovery, appointments, availability and transactions.', bullets: ['React and React Native customer workflows.', 'Node.js / Express APIs and PostgreSQL data structures.', 'SQLite offline functionality and reusable responsive interfaces.', 'Query and index optimisation for application performance.'] },
  { company: 'PGA', role: 'Mobile Engineer', dates: 'OCT 2022 — JUN 2023', description: 'React Native mobile application for listings, profiles and booking workflows.', bullets: ['Android and iOS development with React Native.', 'REST API integration with a VPS-hosted backend.', 'Dynamic job listing updates and appointment-slot availability.', 'Reusable mobile components with NativeWind.'] },
  { company: 'QuickFast', role: 'Mobile Developer', dates: 'APR 2022 — OCT 2022', description: 'Location-aware mobile services and nearby provider matching.', bullets: ['Geolocation, mapping and real-time location tracking.', 'Proximity-based provider matching, bookings and in-app payments.', 'Node.js and MongoDB backend services deployed to a VPS.'] },
];

const principles = [
  { number: '01', title: 'Works across the stack', body: 'Can contribute from the customer-facing React or React Native interface through REST APIs and application data.' },
  { number: '02', title: 'Understands real workflows', body: 'Experience includes commerce, payments, booking, appointment availability, job listings and location-based matching.' },
  { number: '03', title: 'Thinks about data and reliability', body: 'Has worked with PostgreSQL, MongoDB and SQLite, including query optimisation and offline mobile functionality.' },
  { number: '04', title: 'Has deployment context', body: 'Has deployed and maintained Node.js backend services in Linux-based VPS environments and used Docker and CI/CD tools.' },
];

function ArrowUpRight() { return <span aria-hidden="true" className="arrow">↗</span>; }

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelectedProject(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="topline"><span>RICHARD NGATIA</span><span>SOFTWARE ENGINEER <i>·</i> WEB & MOBILE</span><span className="topline-right">PORTFOLIO / 2026</span></div>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Richard Ngatia home">RN<span>.</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'CLOSE −' : 'MENU +'}</button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a><a href="#skills" onClick={closeMenu}>Capabilities</a><a href="#work" onClick={closeMenu}>Selected work</a><a href="#experience" onClick={closeMenu}>Experience</a>
        </nav>
        <a className="header-contact" href="mailto:ngatiarich@gmail.com">LET'S TALK <ArrowUpRight /></a>
      </header>

      <main id="home">
        <section className="hero section-shell">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot" /> OPEN TO REMOTE & HYBRID OPPORTUNITIES</div>
            <h1>I build software that<br /><em>connects the dots.</em></h1>
            <p className="hero-lead">I'm Richard Ngatia — a software engineer working across web, mobile and backend systems. I turn product needs into connected experiences, from the interface people use to the APIs and data that make them work.</p>
            <div className="hero-actions"><a className="button button-dark" href="#work">EXPLORE MY WORK <ArrowUpRight /></a><a className="text-link" href="mailto:ngatiarich@gmail.com">CONTACT RICHARD <ArrowUpRight /></a></div>
            <div className="hero-meta"><span>BASED ON HANDS-ON PRODUCT EXPERIENCE</span><span>4+ YEARS IN SOFTWARE DEVELOPMENT</span></div>
          </div>
          <div className="hero-visual" aria-label="Illustration showing connected frontend, API and database layers">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="visual-caption caption-top">FROM IDEA TO DEPLOYMENT</div>
            <div className="visual-center"><span className="center-mark">RN</span><span className="center-label">PRODUCT<br />ENGINEERING</span></div>
            <div className="visual-node node-ui"><span className="node-icon">◫</span><strong>INTERFACE</strong><small>React · React Native</small></div>
            <div className="visual-node node-api"><span className="node-icon">⌘</span><strong>APPLICATION</strong><small>Node.js · REST</small></div>
            <div className="visual-node node-data"><span className="node-icon">▤</span><strong>DATA</strong><small>PostgreSQL · MongoDB</small></div>
            <div className="visual-caption caption-bottom">ONE CONNECTED PRODUCT</div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true"><div className="ticker-track">REACT <b>✳</b> REACT NATIVE <b>✳</b> TYPESCRIPT <b>✳</b> NODE.JS <b>✳</b> POSTGRESQL <b>✳</b> MOBILE <b>✳</b> API INTEGRATION <b>✳</b> REACT <b>✳</b> REACT NATIVE <b>✳</b> TYPESCRIPT <b>✳</b> NODE.JS <b>✳</b> POSTGRESQL <b>✳</b> MOBILE <b>✳</b> API INTEGRATION <b>✳</b></div></div>

        <section id="about" className="section-shell section-block about-section">
          <div className="section-index"><span>01 / ABOUT</span><span>THE ENGINEER</span></div>
          <div className="about-layout">
            <h2>Good software is more than code. It's <em>how everything works together.</em></h2>
            <div className="about-copy"><p>Richard is a software engineer with 4+ years of experience building and deploying production web and mobile applications. His work spans e-commerce, service discovery, booking, payments, job listings and location-aware services.</p><p>He brings a practical full-stack perspective: creating responsive interfaces, integrating backend services, structuring application data and connecting the pieces into useful end-to-end workflows.</p><p className="about-note">The common thread across his work is simple: understand the user journey, build the application layers that support it, and make the experience dependable.</p></div>
          </div>
          <div className="stat-strip"><div><strong>04+</strong><span>YEARS IN SOFTWARE<br />DEVELOPMENT</span></div><div><strong>04</strong><span>PRODUCT DOMAINS<br />IN CV EXPERIENCE</span></div><div><strong>03</strong><span>PLATFORM TARGETS<br />WEB · ANDROID · IOS</span></div><div><strong>01</strong><span>CONNECTED APPROACH<br />FRONT TO BACK</span></div></div>
        </section>

        <section id="skills" className="section-shell section-block skills-section">
          <div className="section-index"><span>02 / CAPABILITIES</span><span>THE TOOLKIT</span></div>
          <div className="section-heading-row"><h2>Skills built around<br /><em>shipping the whole thing.</em></h2><p>Technology is grouped by the job it does in the product — so it is easy to see where Richard can contribute.</p></div>
          <div className="skill-grid">{skills.map((group, i) => <article className="skill-card" key={group.title}><div className="skill-card-top"><span>0{i + 1}</span><span className="skill-symbol">↗</span></div><h3>{group.title}</h3><p>{group.note}</p><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
        </section>

        <section id="work" className="section-shell section-block work-section">
          <div className="section-index"><span>03 / SELECTED WORK</span><span>PROBLEMS & CONTRIBUTIONS</span></div>
          <div className="section-heading-row"><h2>Real workflows.<br /><em>Practical engineering.</em></h2><p>Four product environments from Richard's CV, described through the user or business problem and the engineering contribution.</p></div>
          <div className="project-grid">{projects.map(project => <button className="project-card" key={project.id} onClick={() => setSelectedProject(project)}><div className="project-card-head"><span>{project.index} / {project.category}</span><span className="project-open">↗</span></div><h3>{project.name}</h3><p>{project.headline}</p><div className="project-card-foot"><span>{project.technologies.slice(0, 4).join(' · ')}</span><span>VIEW CASE <ArrowUpRight /></span></div></button>)}</div>
          <p className="work-disclaimer">Project summaries are based on the responsibilities described in Richard's CV. Quantified results, live demos and public source-code links have not been supplied yet.</p>
        </section>

        <section className="section-shell section-block approach-section">
          <div className="section-index"><span>04 / WHY RICHARD</span><span>HOW HE ADDS VALUE</span></div>
          <div className="section-heading-row"><h2>A useful engineer<br /><em>at the connection points.</em></h2><p>What his experience makes possible for a product team — without stretching the facts or relying on inflated claims.</p></div>
          <div className="principle-list">{principles.map(item => <article className="principle" key={item.number}><span className="principle-number">{item.number}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
        </section>

        <section id="experience" className="section-shell section-block experience-section">
          <div className="section-index"><span>05 / EXPERIENCE</span><span>PROFESSIONAL JOURNEY</span></div>
          <div className="section-heading-row"><h2>Building across<br /><em>different problem spaces.</em></h2><p>Professional roles and dates as supplied in the current CV.</p></div>
          <div className="experience-list">{experience.map((job, i) => <article className="experience-row" key={job.company}><div className="experience-date"><span>0{i + 1}</span><b>{job.dates}</b></div><div className="experience-main"><div className="experience-title"><h3>{job.company}</h3><span>{job.role}</span></div><p>{job.description}</p><ul>{job.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></div></article>)}</div>
        </section>

        <section className="closing section-shell"><div className="closing-left"><span className="eyebrow">HAVE A PRODUCT TO BUILD?</span><h2>Let's make the<br /><em>next thing work.</em></h2></div><div className="closing-right"><p>Looking for a developer who can contribute across web, mobile, APIs and data? Let's talk about the problem you're solving.</p><a className="button button-lime" href="mailto:ngatiarich@gmail.com">START A CONVERSATION <ArrowUpRight /></a><div className="contact-lines"><a href="mailto:ngatiarich@gmail.com">ngatiarich@gmail.com</a><a href="tel:+447846845670">+44 7846 845670</a><a href="https://github.com/richie-harry" target="_blank" rel="noreferrer">github.com/richie-harry <ArrowUpRight /></a></div></div></section>
      </main>

      <footer className="site-footer"><span>© {new Date().getFullYear()} RICHARD NGATIA</span><span>SOFTWARE ENGINEER · WEB & MOBILE</span><a href="#home">BACK TO TOP ↑</a></footer>

      {selectedProject && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}><div className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-title" onClick={event => event.stopPropagation()}><button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close case study">×</button><div className="section-index"><span>{selectedProject.index} / CASE STUDY</span><span>{selectedProject.category}</span></div><h2 id="case-title">{selectedProject.name}</h2><h3>{selectedProject.headline}</h3><div className="case-detail"><div><b>THE CHALLENGE</b><p>{selectedProject.challenge}</p></div><div><b>ENGINEERING CONTRIBUTION</b><ul>{selectedProject.contribution.map(item => <li key={item}>{item}</li>)}</ul></div><div><b>DELIVERED WORKFLOW</b><p>{selectedProject.outcome}</p></div></div><div className="skill-tags modal-tags">{selectedProject.technologies.map(item => <span key={item}>{item}</span>)}</div><p className="work-disclaimer">This case study reflects the scope described in the supplied CV. Additional metrics and project artefacts can be added after candidate review.</p></div></div>}
    </>
  );
}
