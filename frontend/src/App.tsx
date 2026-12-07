import { useState } from "react";
import "./App.css";

type Project = {
  number: string;
  title: string;
  type: string;
  description: string;
  stack: string[];
  repo?: string;
  featured?: boolean;
  visual: string;
  mark: string;
};

const projects: Project[] = [
  {
    number: "01", title: "UnaMatch", type: "Plataforma social · Proyecto principal",
    description: "Una app para conectar personas por sus intereses. Incluye perfiles, chat, comunidades, eventos y recomendaciones por afinidad.",
    stack: ["PHP", "JavaScript", "MySQL", "Cloudinary", "Rubix ML"], repo: "https://github.com/KeyGC/ParadigmasProject", featured: true, visual: "unamatch", mark: "u."
  },
  {
    number: "02", title: "Café La Pérgola", type: "Aplicación web · Proyecto principal",
    description: "Aplicación para apoyar la operación de un restaurante, con funcionalidades CRUD e interfaz adaptable.",
    stack: ["Laravel", "PHP", "JavaScript", "Bootstrap", "MySQL"], visual: "pergola", mark: "café"
  },
  {
    number: "03", title: "Gestión de restaurante", type: "Sistema de gestión · Proyecto en equipo",
    description: "Sistema modular desarrollado en equipo. Colaboré en dos módulos e integré datos entre componentes usando servicios REST y JSON.",
    stack: ["Java", "REST API", "JSON", "Jira"], visual: "restaurant", mark: "01 / 08"
  },
  {
    number: "04", title: "Netflix · Gestión de datos", type: "Aplicación académica · Proyecto en GitHub",
    description: "Aplicación de gestión de contenido con controladores para películas, perfiles, suscripciones, dispositivos y usuarios.",
    stack: ["Java", "Spring Boot", "Bases de datos"], repo: "https://github.com/KeyGC/Proyecto-BasesDatos-Original", visual: "netflix", mark: "N"
  },
  {
    number: "05", title: "Next + Node", type: "Aplicación web · Proyecto en GitHub",
    description: "Aplicación con frontend en Next.js y un backend Node organizado por controladores, servicios, dominio y acceso a datos.",
    stack: ["Next.js", "Node.js", "JavaScript"], repo: "https://github.com/KeyGC/Next-Node", visual: "nextnode", mark: "N/"
  },
];

const github = "https://github.com/KeyGC";
const linkedin = "https://www.linkedin.com/in/keylor-garcia-corrales-8a2135322/";

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d={diagonal ? "M5 15 15 5M6 5h9v9" : "M3.5 10h12m-5-5 5 5-5 5"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card ${project.featured ? "project-card-featured" : ""}`}>
      <div className={`project-art art-${project.visual}`} aria-hidden="true">
        <div className="art-grid" />
        <div className="art-orb" />
        <div className="art-window"><span /><span /><span /><div className="art-mark">{project.mark}</div><i /><i /><i /></div>
        <span className="art-index">KEYGC® — {project.number}</span>
        <span className="art-corner">↗</span>
      </div>
      <div className="project-info">
        <div className="project-eyebrow"><span>{project.number}</span><span>{project.type}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        {project.repo ? <a className="project-link" href={project.repo} target="_blank" rel="noreferrer">Ver repositorio <ArrowIcon diagonal /></a> : <span className="project-link project-link-muted">Proyecto descrito en mi CV</span>}
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Keylor García, inicio"><span className="brand-symbol">k<span>.</span></span><span>KEYLOR GARCÍA<small>SOFTWARE DEVELOPER</small></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen}>{menuOpen ? "×" : "☰"}</button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Navegación principal" onClick={() => setMenuOpen(false)}>
          <a href="#proyectos">Proyectos</a><a href="#sobre-mi">Sobre mí</a><a href="#stack">Tecnologías</a>
          <a className="nav-cta" href="#contacto">Hablemos <ArrowIcon diagonal /></a>
        </nav>
      </header>

      <section className="hero page-wrap" id="inicio">
        <div className="hero-copy">
          <div className="availability"><span /> COSTA RICA · ABIERTO A NUEVOS RETOS</div>
          <p className="hero-kicker">HOLA, SOY KEYLOR <span>✳</span></p>
          <h1>Construyo ideas<br />que <span className="gradient-text">cobran vida.</span></h1>
          <p className="hero-description">Desarrollador de software enfocado en crear experiencias web útiles, conectar datos y convertir problemas reales en productos digitales.</p>
          <div className="hero-actions"><a className="button-primary" href="#proyectos">Explorar proyectos <ArrowIcon /></a><a className="text-link" href={github} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a></div>
          <div className="hero-socials"><a href={linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a><span>·</span><a href={github} target="_blank" rel="noreferrer">GITHUB ↗</a><span>·</span><span>HEREDIA, CR</span></div>
        </div>

        <div className="hero-stage" aria-label="Ilustración tridimensional con una interfaz de programación">
          <div className="stage-halo" /><div className="stage-orbit orbit-one" /><div className="stage-orbit orbit-two" />
          <div className="floating-chip chip-top">&lt;code /&gt; <span>✳</span></div>
          <div className="floating-chip chip-bottom"><span className="pulse-dot" /> DISPONIBLE PARA COLABORAR</div>
          <div className="hero-cube"><div className="cube-face cube-front"><div className="cube-topline"><span>✳</span><span>KEYGC.DEV</span><span>↗</span></div><div className="cube-portrait"><img src="/images/IMGKey1.1.png" alt="Retrato ilustrado de Keylor García" /></div><div className="cube-caption"><span>CREATIVIDAD<br />EN CÓDIGO.</span><strong>KG<span>.</span></strong></div></div><div className="cube-face cube-side"><span>DESIGN<br />×<br />CODE</span></div><div className="cube-face cube-bottom" /></div>
          <div className="code-card"><span className="code-dots">● ● ●</span><span><b>const</b> idea = <i>"wow"</i>;</span><span>build(idea);<b className="cursor">_</b></span></div>
          <span className="stage-label">FIG 01 — CREATIVE DEVELOPER</span>
        </div>
        <a className="scroll-hint" href="#proyectos"><span /> DESLIZA PARA EXPLORAR <b>↓</b></a>
      </section>

      <div className="ticker" aria-label="Áreas de trabajo"><div className="ticker-track">{Array.from({ length: 2 }, (_, i) => <span key={i}>DISEÑO CON INTENCIÓN <b>✳</b> DESARROLLO WEB <b>✳</b> EXPERIENCIAS DIGITALES <b>✳</b> COSTA RICA <b>✳</b> DISEÑO CON INTENCIÓN <b>✳</b> DESARROLLO WEB <b>✳</b></span>)}</div></div>

      <section className="projects-section page-wrap section-pad" id="proyectos">
        <div className="section-heading"><div><p className="eyebrow">01 — COSAS QUE HE CONSTRUIDO</p><h2>Proyectos con<br /><span className="gradient-text">propósito.</span></h2></div><p className="section-intro">Una selección de proyectos personales, académicos y colaborativos donde las ideas se convierten en soluciones reales.</p></div>
        <div className="project-grid">{projects.map((project) => <ProjectCard key={project.number} project={project} />)}</div>
        <a className="all-projects" href={github} target="_blank" rel="noreferrer">Explorar todos mis repositorios <ArrowIcon diagonal /></a>
      </section>

      <section className="about-section" id="sobre-mi"><div className="about-inner page-wrap"><div className="about-stamp"><span>HECHO CON<br />CURIOSIDAD</span><b>✳</b><small>CR · 2026</small></div><div className="about-copy"><p className="eyebrow">02 — UN POCO SOBRE MÍ</p><h2>Pienso en sistemas.<br /><span className="gradient-text">Creo en personas.</span></h2><p>Desarrollador de software enfocado en crear aplicaciones que resuelven necesidades concretas. Tengo experiencia en desarrollo web, diseño de bases de datos e integración de APIs.</p><p>También comparto lo que aprendo como tutor de programación y matemáticas. Creo que el buen software empieza escuchando y mejora cuando se construye en equipo.</p><div className="about-facts"><div><strong>UNA</strong><span>Ingeniería en Sistemas</span></div><div><strong>ES / EN</strong><span>Español nativo · Inglés B2</span></div><div><strong>TEAM</strong><span>Colaboración y aprendizaje</span></div></div></div></div></section>

      <section className="stack-section page-wrap section-pad" id="stack"><div className="section-heading stack-heading"><div><p className="eyebrow">03 — HERRAMIENTAS DE TRABAJO</p><h2>Mi caja de<br /><span className="gradient-text">herramientas.</span></h2></div><p className="section-intro">Tecnologías y fundamentos que aparecen en mi experiencia académica y práctica.</p></div><div className="stack-grid"><div><span className="stack-number">01</span><h3>Lenguajes</h3><p>Java · JavaScript · PHP · Python<br />C · C++ · C#</p></div><div><span className="stack-number">02</span><h3>Web & frameworks</h3><p>HTML5 · CSS3 · Bootstrap · jQuery<br />Laravel · React · Vue.js · Angular<br />Next.js · .NET</p></div><div><span className="stack-number">03</span><h3>Datos & APIs</h3><p>MySQL · SQL Server · Oracle<br />REST APIs · JSON · HTTP Endpoints</p></div><div><span className="stack-number">04</span><h3>Herramientas & fundamentos</h3><p>Git · GitHub · Jira · NetBeans<br />Visual Studio · Eclipse<br />OOP · Estructuras de datos · CRUD<br />MVC · Diseño de bases de datos<br />Prepared Statements</p></div></div></section>

      <footer className="contact-section" id="contacto"><div className="contact-inner page-wrap"><p className="eyebrow">04 — ¿CONSTRUIMOS ALGO?</p><h2>Las buenas ideas<br />empiezan con un <span className="gradient-text">hola.</span></h2><p>¿Tienes un proyecto, una idea o simplemente quieres conectar? Escríbeme por LinkedIn.</p><a className="button-primary" href={linkedin} target="_blank" rel="noreferrer">Conectar en LinkedIn <ArrowIcon diagonal /></a><div className="footer-bottom"><a className="brand footer-brand" href="#inicio"><span className="brand-symbol">k<span>.</span></span><span>KEYLOR GARCÍA<small>SOFTWARE DEVELOPER</small></span></a><span>DISEÑADO Y CONSTRUIDO CON CURIOSIDAD <b>✳</b></span><a href={github} target="_blank" rel="noreferrer">GITHUB ↗</a><span>© 2026 KEYLOR GARCÍA</span></div></div></footer>
    </main>
  );
}

export default App;
