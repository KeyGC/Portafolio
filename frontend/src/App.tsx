import { useEffect, useState } from "react";
import "./App.css";

type Language = "es" | "en";

type Project = {
  number: string;
  title: string;
  type: Record<Language, string>;
  description: Record<Language, string>;
  stack: string[];
  repo?: string;
  featured?: boolean;
  visual: string;
  mark: string;
};

const projects: Project[] = [
  {
    number: "01", title: "UnaMatch",
    type: { es: "Plataforma social · Proyecto principal", en: "Social platform · Featured project" },
    description: {
      es: "Una app para conectar personas por sus intereses. Incluye perfiles, chat, comunidades, eventos y recomendaciones por afinidad.",
      en: "An app that connects people through shared interests. Includes profiles, chat, communities, events, and interest-based recommendations.",
    },
    stack: ["PHP", "JavaScript", "MySQL", "Cloudinary", "Rubix ML"], repo: "https://github.com/KeyGC/ParadigmasProject", featured: true, visual: "unamatch", mark: "u.",
  },
  {
    number: "02", title: "Café La Pérgola",
    type: { es: "Aplicación web · Proyecto principal", en: "Web application · Featured project" },
    description: {
      es: "Aplicación para apoyar la operación de un restaurante, con funcionalidades CRUD e interfaz adaptable.",
      en: "An application that supports restaurant operations, with CRUD features and a responsive interface.",
    },
    stack: ["Laravel", "PHP", "JavaScript", "Bootstrap", "MySQL"], visual: "pergola", mark: "café",
  },
  {
    number: "03", title: "Gestión de restaurante",
    type: { es: "Sistema de gestión · Proyecto en equipo", en: "Management system · Team project" },
    description: {
      es: "Sistema modular desarrollado en equipo. Colaboré en dos módulos e integré datos entre componentes usando servicios REST y JSON.",
      en: "A modular system built by a team. I contributed to two modules and connected components through REST services and JSON.",
    },
    stack: ["Java", "REST API", "JSON", "Jira"], visual: "restaurant", mark: "01 / 08",
  },
  {
    number: "04", title: "Netflix · Gestión de datos",
    type: { es: "Aplicación académica · Proyecto en GitHub", en: "Academic application · GitHub project" },
    description: {
      es: "Aplicación de gestión de contenido con controladores para películas, perfiles, suscripciones, dispositivos y usuarios.",
      en: "A content management application with controllers for movies, profiles, subscriptions, devices, and users.",
    },
    stack: ["Java", "Spring Boot", "Bases de datos"], repo: "https://github.com/KeyGC/Proyecto-BasesDatos-Original", visual: "netflix", mark: "N",
  },
  {
    number: "05", title: "Next + Node",
    type: { es: "Aplicación web · Proyecto en GitHub", en: "Web application · GitHub project" },
    description: {
      es: "Aplicación con frontend en Next.js y un backend Node organizado por controladores, servicios, dominio y acceso a datos.",
      en: "An application with a Next.js frontend and a Node backend organized into controllers, services, domain, and data access.",
    },
    stack: ["Next.js", "Node.js", "JavaScript"], repo: "https://github.com/KeyGC/Next-Node", visual: "nextnode", mark: "N/",
  },
];

const copy = {
  es: {
    navProjects: "Proyectos", navAbout: "Sobre mí", navStack: "Tecnologías", navContact: "Hablemos",
    switchLanguage: "Cambiar idioma", menuOpen: "Abrir menú", menuClose: "Cerrar menú", navLabel: "Navegación principal",
    availability: "COSTA RICA · ABIERTO A NUEVOS RETOS", hello: "HOLA, SOY KEYLOR", tickerWeb: "DESARROLLO WEB",
    heroTitle: <>Construyo ideas<br />que <span className="gradient-text">cobran vida.</span></>,
    heroDescription: "Desarrollador de software enfocado en crear experiencias web útiles, conectar datos y convertir problemas reales en productos digitales.",
    explore: "Explorar proyectos", linkedin: "LINKEDIN", location: "HEREDIA, CR",
    illustration: "Ilustración tridimensional con una interfaz de programación", portrait: "Retrato ilustrado de Keylor García",
    available: "DISPONIBLE PARA COLABORAR", creativity: <>CREATIVIDAD<br />EN CÓDIGO.</>, stageLabel: "FIG 01 — CREATIVE DEVELOPER",
    scroll: "DESLIZA PARA EXPLORAR", tickerLabel: "Áreas de trabajo", ticker: "DISEÑO CON INTENCIÓN", tickerExperiences: "EXPERIENCIAS DIGITALES",
    projectsEyebrow: "01 — COSAS QUE HE CONSTRUIDO", projectsTitle: <>Proyectos con<br /><span className="gradient-text">propósito.</span></>,
    projectsIntro: "Una selección de proyectos personales, académicos y colaborativos donde las ideas se convierten en soluciones reales.",
    repo: "Ver repositorio", cvProject: "Proyecto descrito en mi CV", allRepos: "Explorar todos mis repositorios",
    aboutEyebrow: "02 — UN POCO SOBRE MÍ", stamp: <>HECHO CON<br />CURIOSIDAD</>,
    aboutTitle: <>Pienso en sistemas.<br /><span className="gradient-text">Creo en personas.</span></>,
    aboutFirst: "Desarrollador de software enfocado en crear aplicaciones que resuelven necesidades concretas. Tengo experiencia en desarrollo web, diseño de bases de datos e integración de APIs.",
    aboutSecond: "También comparto lo que aprendo como tutor de programación y matemáticas. Creo que el buen software empieza escuchando y mejora cuando se construye en equipo.",
    education: "Ingeniería en Sistemas", languages: "Español nativo · Inglés B2", teamwork: "Colaboración y aprendizaje",
    stackEyebrow: "03 — HERRAMIENTAS DE TRABAJO", stackTitle: <>Mi caja de<br /><span className="gradient-text">herramientas.</span></>,
    stackIntro: "Tecnologías y fundamentos que aparecen en mi experiencia académica y práctica.",
    languagesTitle: "Lenguajes", webTitle: "Web y frameworks", dataTitle: "Datos y APIs", toolsTitle: "Herramientas y fundamentos",
    dataLine: <>REST APIs · JSON · HTTP Endpoints</>, toolsLineOne: <>OOP · Estructuras de datos · CRUD</>, toolsLineTwo: <>MVC · Diseño de bases de datos</>,
    contactEyebrow: "04 — ¿CONSTRUIMOS ALGO?", contactTitle: <>Las buenas ideas<br />empiezan con un <span className="gradient-text">hola.</span></>,
    contactText: "¿Tienes un proyecto, una idea o simplemente quieres conectar? Escríbeme por LinkedIn.", connect: "Conectar en LinkedIn",
    footerNote: "DISEÑADO Y CONSTRUIDO CON CURIOSIDAD", copyright: "© 2026 KEYLOR GARCÍA",
  },
  en: {
    navProjects: "Projects", navAbout: "About", navStack: "Technologies", navContact: "Let's talk",
    switchLanguage: "Change language", menuOpen: "Open menu", menuClose: "Close menu", navLabel: "Main navigation",
    availability: "COSTA RICA · OPEN TO OPPORTUNITIES", hello: "HI, I'M KEYLOR", tickerWeb: "WEB DEVELOPMENT",
    heroTitle: <>I build ideas<br />that <span className="gradient-text">come to life.</span></>,
    heroDescription: "Software developer focused on creating useful web experiences, connecting data, and turning real problems into digital products.",
    explore: "Explore projects", linkedin: "LINKEDIN", location: "HEREDIA, CR",
    illustration: "Three-dimensional illustration with a coding interface", portrait: "Illustrated portrait of Keylor García",
    available: "OPEN TO COLLABORATE", creativity: <>CREATIVITY<br />IN CODE.</>, stageLabel: "FIG 01 — CREATIVE DEVELOPER",
    scroll: "SCROLL TO EXPLORE", tickerLabel: "Areas of work", ticker: "PURPOSEFUL DESIGN", tickerExperiences: "DIGITAL EXPERIENCES",
    projectsEyebrow: "01 — THINGS I'VE BUILT", projectsTitle: <>Projects with<br /><span className="gradient-text">purpose.</span></>,
    projectsIntro: "A selection of personal, academic, and collaborative projects where ideas become real solutions.",
    repo: "View repository", cvProject: "Project featured on my résumé", allRepos: "Explore all my repositories",
    aboutEyebrow: "02 — A LITTLE ABOUT ME", stamp: <>BUILT WITH<br />CURIOSITY</>,
    aboutTitle: <>I think in systems.<br /><span className="gradient-text">I believe in people.</span></>,
    aboutFirst: "Software developer focused on building applications that solve real needs. I have experience in web development, database design, and API integration.",
    aboutSecond: "I also share what I learn as a programming and mathematics tutor. I believe great software starts by listening and gets better when built as a team.",
    education: "Systems Engineering", languages: "Native Spanish · B2 English", teamwork: "Collaboration and learning",
    stackEyebrow: "03 — TOOLS OF THE TRADE", stackTitle: <>My toolbox,<br /><span className="gradient-text">always growing.</span></>,
    stackIntro: "Technologies and concepts from my hands-on and academic experience.",
    languagesTitle: "Languages", webTitle: "Web & frameworks", dataTitle: "Data & APIs", toolsTitle: "Tools & concepts",
    dataLine: <>REST APIs · JSON · HTTP endpoints</>, toolsLineOne: <>OOP · Data structures · CRUD</>, toolsLineTwo: <>MVC · Database design</>,
    contactEyebrow: "04 — SHALL WE BUILD SOMETHING?", contactTitle: <>Great ideas<br />start with a <span className="gradient-text">hello.</span></>,
    contactText: "Have a project, an idea, or just want to connect? Reach out to me on LinkedIn.", connect: "Connect on LinkedIn",
    footerNote: "DESIGNED AND BUILT WITH CURIOSITY", copyright: "© 2026 KEYLOR GARCÍA",
  },
};

const github = "https://github.com/KeyGC";
const linkedin = "https://www.linkedin.com/in/keylor-garcia-corrales-8a2135322/";

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d={diagonal ? "M5 15 15 5M6 5h9v9" : "M3.5 10h12m-5-5 5 5-5 5"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function ProjectCard({ project, language, repoLabel, cvLabel }: { project: Project; language: Language; repoLabel: string; cvLabel: string }) {
  return (
    <article className={`project-card ${project.featured ? "project-card-featured" : ""}`}>
      <div className={`project-art art-${project.visual}`} aria-hidden="true">
        <div className="art-grid" /><div className="art-orb" />
        <div className="art-window"><span /><span /><span /><div className="art-mark">{project.mark}</div><i /><i /><i /></div>
        <span className="art-index">KEYGC® — {project.number}</span><span className="art-corner">↗</span>
      </div>
      <div className="project-info">
        <div className="project-eyebrow"><span>{project.number}</span><span>{project.type[language]}</span></div>
        <h3>{project.title}</h3><p>{project.description[language]}</p>
        <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        {project.repo ? <a className="project-link" href={project.repo} target="_blank" rel="noreferrer">{repoLabel} <ArrowIcon diagonal /></a> : <span className="project-link project-link-muted">{cvLabel}</span>}
      </div>
    </article>
  );
}

function App() {
  const [language, setLanguage] = useState<Language>(() => localStorage.getItem("portfolio-language") === "en" ? "en" : "es");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === "es" ? "Keylor García — Software Developer" : "Keylor García — Software Developer";
    localStorage.setItem("portfolio-language", language);
  }, [language]);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label={language === "es" ? "Keylor García, inicio" : "Keylor García, home"}><span className="brand-symbol">k<span>.</span></span><span>KEYLOR GARCÍA<small>SOFTWARE DEVELOPER</small></span></a>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label={t.navLabel} onClick={() => setMenuOpen(false)}>
          <a href="#proyectos">{t.navProjects}</a><a href="#sobre-mi">{t.navAbout}</a><a href="#stack">{t.navStack}</a>
          <a className="nav-cta" href="#contacto">{t.navContact} <ArrowIcon diagonal /></a>
        </nav>
        <div className="topbar-actions">
          <div className="language-switch" role="group" aria-label={t.switchLanguage}>
            <button type="button" className={language === "es" ? "language-option language-active" : "language-option"} aria-pressed={language === "es"} onClick={() => setLanguage("es")}>ES</button>
            <span className="language-divider" aria-hidden="true" />
            <button type="button" className={language === "en" ? "language-option language-active" : "language-option"} aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
          </div>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? t.menuClose : t.menuOpen} aria-expanded={menuOpen}>{menuOpen ? "×" : "☰"}</button>
        </div>
      </header>

      <section className="hero page-wrap" id="inicio">
        <div className="hero-copy">
          <div className="availability"><span /> {t.availability}</div><p className="hero-kicker">{t.hello} <span>✳</span></p>
          <h1>{t.heroTitle}</h1><p className="hero-description">{t.heroDescription}</p>
          <div className="hero-actions"><a className="button-primary" href="#proyectos">{t.explore} <ArrowIcon /></a><a className="text-link" href={github} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a></div>
          <div className="hero-socials"><a href={linkedin} target="_blank" rel="noreferrer">{t.linkedin} ↗</a><span>·</span><a href={github} target="_blank" rel="noreferrer">GITHUB ↗</a><span>·</span><span>{t.location}</span></div>
        </div>
        <div className="hero-stage" aria-label={t.illustration}>
          <div className="stage-halo" /><div className="stage-orbit orbit-one" /><div className="stage-orbit orbit-two" />
          <div className="floating-chip chip-top">&lt;code /&gt; <span>✳</span></div>
          <div className="floating-chip chip-bottom"><span className="pulse-dot" /> {t.available}</div>
          <div className="hero-cube"><div className="cube-face cube-front"><div className="cube-topline"><span>✳</span><span>KEYGC.DEV</span><span>↗</span></div><div className="cube-portrait"><img src="/images/IMGKey1.1.png" alt={t.portrait} /></div><div className="cube-caption"><span>{t.creativity}</span><strong>KG<span>.</span></strong></div></div><div className="cube-face cube-side"><span>DESIGN<br />×<br />CODE</span></div><div className="cube-face cube-bottom" /></div>
          <div className="code-card"><span className="code-dots">● ● ●</span><span><b>const</b> idea = <i>"wow"</i>;</span><span>build(idea);<b className="cursor">_</b></span></div>
          <span className="stage-label">{t.stageLabel}</span>
        </div>
        <a className="scroll-hint" href="#proyectos"><span /> {t.scroll} <b>↓</b></a>
      </section>

      <div className="ticker" aria-label={t.tickerLabel}><div className="ticker-track">{Array.from({ length: 2 }, (_, i) => <span key={i}>{t.ticker} <b>✳</b> {t.tickerWeb} <b>✳</b> {t.tickerExperiences} <b>✳</b> COSTA RICA <b>✳</b> {t.ticker} <b>✳</b> {t.tickerWeb} <b>✳</b></span>)}</div></div>

      <section className="projects-section page-wrap section-pad" id="proyectos">
        <div className="section-heading"><div><p className="eyebrow">{t.projectsEyebrow}</p><h2>{t.projectsTitle}</h2></div><p className="section-intro">{t.projectsIntro}</p></div>
        <div className="project-grid">{projects.map((project) => <ProjectCard key={project.number} project={project} language={language} repoLabel={t.repo} cvLabel={t.cvProject} />)}</div>
        <a className="all-projects" href={github} target="_blank" rel="noreferrer">{t.allRepos} <ArrowIcon diagonal /></a>
      </section>

      <section className="about-section" id="sobre-mi"><div className="about-inner page-wrap"><div className="about-stamp"><span>{t.stamp}</span><b>✳</b><small>CR · 2026</small></div><div className="about-copy"><p className="eyebrow">{t.aboutEyebrow}</p><h2>{t.aboutTitle}</h2><p>{t.aboutFirst}</p><p>{t.aboutSecond}</p><div className="about-facts"><div><strong>UNA</strong><span>{t.education}</span></div><div><strong>ES / EN</strong><span>{t.languages}</span></div><div><strong>TEAM</strong><span>{t.teamwork}</span></div></div></div></div></section>

      <section className="stack-section page-wrap section-pad" id="stack"><div className="section-heading stack-heading"><div><p className="eyebrow">{t.stackEyebrow}</p><h2>{t.stackTitle}</h2></div><p className="section-intro">{t.stackIntro}</p></div><div className="stack-grid"><div><span className="stack-number">01</span><h3>{t.languagesTitle}</h3><p>Java · JavaScript · PHP · Python<br />C · C++ · C#</p></div><div><span className="stack-number">02</span><h3>{t.webTitle}</h3><p>HTML5 · CSS3 · Bootstrap · jQuery<br />Laravel · React · Vue.js · Angular<br />Next.js · .NET</p></div><div><span className="stack-number">03</span><h3>{t.dataTitle}</h3><p>MySQL · SQL Server · Oracle<br />{t.dataLine}</p></div><div><span className="stack-number">04</span><h3>{t.toolsTitle}</h3><p>Git · GitHub · Jira · NetBeans<br />Visual Studio · Eclipse<br />{t.toolsLineOne}<br />{t.toolsLineTwo}<br />Prepared Statements</p></div></div></section>

      <footer className="contact-section" id="contacto"><div className="contact-inner page-wrap"><p className="eyebrow">{t.contactEyebrow}</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p><a className="button-primary" href={linkedin} target="_blank" rel="noreferrer">{t.connect} <ArrowIcon diagonal /></a><div className="footer-bottom"><a className="brand footer-brand" href="#inicio"><span className="brand-symbol">k<span>.</span></span><span>KEYLOR GARCÍA<small>SOFTWARE DEVELOPER</small></span></a><span>{t.footerNote} <b>✳</b></span><a href={github} target="_blank" rel="noreferrer">GITHUB ↗</a><span>{t.copyright}</span></div></div></footer>
    </main>
  );
}

export default App;
