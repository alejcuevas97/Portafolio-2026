import { useEffect, useState } from 'react'
import patinpayImage from './assets/patinpay.webp'
import './App.css'

const Arrow = () => <span aria-hidden="true">↗</span>

const Icon = ({ name }: { name: string }) => (
  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    {name === 'layers' && <><path d="m12 3-9 5 9 5 9-5-9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>}
    {name === 'api' && <><path d="M8 9 4 12l4 3M16 9l4 3-4 3M14 5l-4 14"/><rect x="2" y="2" width="20" height="20" rx="5"/></>}
    {name === 'clock' && <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>}
    {name === 'shield' && <><path d="M12 3 4.5 6v5c0 5 3.2 8.2 7.5 10 4.3-1.8 7.5-5 7.5-10V6L12 3Z"/><path d="m9 12 2 2 4-4"/></>}
    {name === 'box' && <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/></>}
  </svg>
)

const ArchitectureDiagram = () => (
  <div className="architecture" aria-label="Backend architecture diagram">
    <div className="arch-grid" />
    <div className="arch-main">
      <div className="arch-node"><span className="node-dot" /> Client</div>
      <div className="arch-arrow">↓</div>
      <div className="arch-node"><span className="node-code">&lt;/&gt;</span> REST API</div>
      <div className="arch-arrow">↓</div>
      <button className="arch-node active" type="button"><span className="django-mark">dj</span> Django / DRF</button>
      <div className="arch-arrow">↓</div>
      <div className="arch-node"><span className="node-gear">⚙</span> Business Logic</div>
      <div className="arch-arrow">↓</div>
      <div className="arch-bottom"><div className="arch-node postgres"><span>♢</span> PostgreSQL</div><div className="arch-node celery"><span>C</span> Celery</div></div>
    </div>
    <div className="arch-side">
      <div className="arch-node"><span className="redis-mark">◆</span> Redis</div>
      <div className="arch-arrow">↓</div>
      <div className="arch-node">⌛ Background Tasks</div>
    </div>
  </div>
)

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting && setActiveSection(entry.target.id))
    }, { rootMargin: '-35% 0px -55%' })
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const nav = [
    ['home', 'Home'], ['projects', 'Projects'], ['lab', 'Backend Lab'],
    ['stack', 'Tech Stack'], ['certificates', 'Certificates'], ['experience', 'Experience'], ['about', 'About'],
  ]

  return (
    <>
      <header className="header">
        <a className="brand" href="#home" aria-label="Alejandro Cuevas, inicio"><span className="brand-mark">AC</span><span>Alejandro Cuevas</span></a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(v => !v)}>Menu</button>
        <nav id="main-nav" className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary navigation">
          {nav.map(([id, label]) => <a key={id} className={activeSection === id ? 'active' : ''} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        </nav>
        <a className="contact-button" href="#contact" onClick={closeMenu}>Contact <Arrow /></a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Backend Developer</p>
            <h1>Engineering<br />reliable backend<br /><em>systems.</em></h1>
            <p className="hero-description">Construyo aplicaciones backend, APIs e integraciones con Python y Django, enfocándome en arquitectura, mantenibilidad y soluciones preparadas para producción.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore Projects <Arrow /></a>
              <a className="button secondary" href="/Alejandro-Cuevas-CV.pdf" download="Alejandro-Cuevas-CV.pdf">Download CV <span aria-hidden="true">↓</span></a>
            </div>
            <div className="tech-row" aria-label="Primary technologies"><span>🐍</span><span>dj</span><span>♢</span><span className="redis-logo">◆</span><span>▥</span><span>GitHub</span></div>
          </div>
          <ArchitectureDiagram />
        </section>

        <section className="philosophy section" id="about">
          <div className="section-heading"><p className="kicker">Engineering principles</p><h2>How I engineer software</h2></div>
          <div className="principles">
            {[
              ['01', 'layers', 'Backend Architecture', 'Arquitectura organizada, separación de responsabilidades y código mantenible.'],
              ['02', 'api', 'API Engineering', 'APIs REST, autenticación, validación y comunicación entre sistemas.'],
              ['03', 'clock', 'Asynchronous Processing', 'Procesamiento en segundo plano con Redis y Celery.'],
              ['04', 'shield', 'Production Engineering', 'Docker, CI/CD, despliegues y observabilidad.'],
            ].map(([num, icon, title, text]) => <article className="principle" key={num}><div className="principle-top"><span>{num}</span><Icon name={icon} /></div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section className="case-study section" id="projects">
          <a className="back-link" href="#home">← Back to projects</a>
          <div className="case-layout">
            <div className="case-copy">
              <p className="kicker">Featured case study</p>
              <h2><strong>PATINPAY</strong> — Building a SaaS platform from zero to production.</h2>
              <p>Diseñé y desarrollé en solitario una plataforma SaaS de gestión de eventos, desde cero hasta producción.</p>
              <div className="tags"><span>Python</span><span>Django</span><span>React</span><span>PostgreSQL</span><span>Redis</span><span>Celery</span><span>Docker</span><span>GitHub Actions</span><span>CI/CD</span><span>Grafana</span><span>Loki</span><span>Prometheus</span><span>Tempo</span></div>
            </div>
            <div className="patinpay-mark"><img src={patinpayImage} alt="Competidores de patinaje representando PATINPAY" loading="lazy" /></div>
          </div>
          <div className="case-grid">
            <aside className="case-index">
              {[
                ['box', 'Project Overview', 'Plataforma SaaS para gestionar eventos, compras y procesos comerciales.'],
                ['layers', 'System Architecture', 'Separación entre interfaces, APIs, servicios y persistencia.'],
                ['api', 'Backend Engineering', 'Django y APIs REST para lógica de negocio y validaciones.'],
                ['clock', 'Async Processing', 'Redis y Celery para tareas de compras y notificaciones.'],
                ['box', 'Database', 'PostgreSQL como motor principal de datos.'],
              ].map(([icon, title, text]) => <article key={title}><Icon name={icon}/><div><h3>{title}</h3><p>{text}</p></div></article>)}
            </aside>
            <div className="system-diagram">
              <p className="diagram-title">System Architecture</p>
              <div className="system-users"><div>♟</div><span>Users</span></div>
              <div className="system-browser"><div>▣</div><span>Web App</span></div>
              <div className="system-api"><div>&lt;/&gt;</div><span>API</span></div>
              <div className="system-line"><span /><span /><span /></div>
              <div className="system-django"><span className="django-mark">dj</span> Django</div>
              <div className="system-services"><div>♢<span>PostgreSQL</span></div><div className="redis-service">◆<span>Redis</span></div><div>C<span>Celery</span></div></div>
            </div>
          </div>
          <div className="case-foot"><div><strong>Integrations</strong><p>Resend para notificaciones.</p></div><div><strong>Infrastructure & Observability</strong><p>CI/CD, despliegue y observabilidad con Grafana, Loki, Prometheus y Tempo.</p></div><a className="button primary" href="https://patinpay-frontend.pages.dev" target="_blank" rel="noreferrer">Sitio web <Arrow /></a></div>
        </section>

        <section className="lab section" id="lab">
          <div className="lab-heading"><div><p className="kicker">Knowledge base</p><h2>Backend Lab</h2></div><a href="#lab">Technical articles, guides and experiments <Arrow /></a></div>
          <div className="articles">
            {[
              ['DRF', 'Building REST APIs with Django REST Framework', '3 min read'],
              ['Celery', 'Background Tasks with Celery and Redis', '4 min read'],
              ['PostgreSQL', 'PostgreSQL Database Design', '5 min read'],
              ['Django', 'Clean Architecture in Django', '6 min read'],
              ['Docker', 'Dockerizing Django Applications', '4 min read'],
              ['Security', 'Authentication and API Security', '5 min read'],
            ].map(([category, title, time], index) => <article className="article-card" key={title}><div className="code-preview"><div className="code-dots"><i/><i/><i/></div><pre><code>{index === 0 ? 'class TaskViewSet:\n    queryset = Task.objects.all()' : index === 1 ? '@shared_task\ndef notify_user(user_id):\n    send_notification(user_id)' : 'SELECT * FROM systems\nWHERE status = \'production\';'}</code></pre></div><div className="article-meta"><span>{category}</span><span>{time}</span></div><h3>{title}</h3><a href="#lab">Read article <Arrow /></a></article>)}
          </div>
        </section>

        <section className="stack section" id="stack">
          <div className="section-heading"><p className="kicker">Tools & systems</p><h2>My Tech Stack</h2><p>Technologies I use to build stable and reliable systems.</p></div>
          <div className="stack-grid">
            {[
              ['Backend Engineering', ['Python','Django','Django REST Framework']],
              ['Data & Processing', ['PostgreSQL','Redis','Celery']],
              ['Frontend', ['React','TypeScript','JavaScript','Tailwind CSS']],
              ['DevOps & Observability', ['Docker','Git','GitHub Actions','CI/CD','Grafana','Loki','Prometheus','Tempo']],
            ].map(([title, items]) => <article key={title as string}><h3>{title as string}</h3><div className="stack-items">{(items as string[]).map(item => <span key={item}>{item}</span>)}</div></article>)}
          </div>
        </section>

        <section className="certificates section" id="certificates">
          <div className="section-heading"><p className="kicker">Continuous learning</p><h2>Certificates</h2></div>
          <div className="certificate-list">
            {[
              ['Python Django Full Stack Development: Build Modern Web App', 'Sayman Creative Institute', '/certificates/UC-ff9c7bc7-aa59-42e1-b4d4-5887b3f7aacb.pdf'],
              ['Maestría en JavaScript: Desde Principiante Hasta Experto', 'Lubutech Dev', '/certificates/UC-ea1c6779-cc13-4410-bfb7-6b35bbeb6673.pdf'],
              ['SQL: Creación de Bases de Datos (De cero a profesional)', 'DataBoosters Academy', '/certificates/UC-767b4f26-a81a-4d0d-a103-9e37741bc955.pdf'],
              ['Máster en Diseño Web con Inteligencia Artificial 2026', 'Renato Jesús Yacolca Neyra', '/certificates/UC-3d4ec921-7592-45e3-ba2e-654bae1f694e.pdf'],
            ].map(([title, issuer, pdf]) => <a className="certificate-link" href={pdf} target="_blank" rel="noreferrer" key={title}><span><strong>{title}</strong><small>{issuer}</small></span><b>View certificate <Arrow /></b></a>)}
          </div>
        </section>

        <section className="experience section" id="experience">
          <div className="section-heading"><p className="kicker">Professional journey</p><h2>Experience</h2></div>
          <article className="experience-card"><div className="experience-role"><span className="role-dot"/><div><h3>PATINPAY</h3><p>Proyectista y desarrollador · Proyecto propio</p></div></div><div className="experience-copy"><p>Diseñé y desarrollé una plataforma SaaS de gestión de eventos de cero a producción.</p><ul><li>Backend con Django REST Framework y autenticación JWT con roles.</li><li>Frontend React/Vite/PWA, pagos, webhooks y control de acceso por QR.</li><li>Integración de LiveKit para streaming y despliegue con Cloudflare.</li></ul><div className="project-links"><a href="https://patinpay-frontend.pages.dev" target="_blank" rel="noreferrer">Sitio web <Arrow /></a></div></div></article>
          <article className="experience-card"><div className="experience-role"><span className="role-dot"/><div><h3>FariTurs</h3><p>Proyecto web · React & TypeScript</p></div></div><div className="experience-copy"><p>Desarrollo de una landing bilingüe para un servicio de transporte turístico privado en Cuba.</p><ul><li>Interfaz responsive construida con React, TypeScript, Vite y Tailwind CSS.</li><li>Experiencia en español e inglés con información de excursiones y solicitudes de viaje.</li></ul><div className="project-links"><a href="https://fariturs.pages.dev" target="_blank" rel="noreferrer">Sitio web <Arrow /></a></div></div></article>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-grid"><div><p className="kicker">Get in touch</p><h2>Hi, I'm Alejandro Cuevas.</h2><p>Backend Developer especializado en Python y Django. Construyo sistemas confiables, APIs robustas y soluciones mantenibles.</p>          <div className="contact-links"><a href="https://linkedin.com/in/alejandro-cuevas" target="_blank" rel="noreferrer">in <span>LinkedIn</span></a><a href="https://github.com/alejcuevas97" target="_blank" rel="noreferrer">⌘ <span>GitHub</span></a><a href="mailto:alejcuevas97@gmail.com">@ <span>Email</span></a></div><a className="button secondary" href="/Alejandro-Cuevas-CV.pdf" download="Alejandro-Cuevas-CV.pdf">Download CV <span>↓</span></a></div><div className="contact-cta"><h2>Let's build something reliable.</h2><p>Disponible para colaborar en proyectos backend, APIs y plataformas SaaS.</p><div className="availability"><span/> Available for new opportunities</div><a className="email-link" href="mailto:alejcuevas97@gmail.com">Contact <Arrow /></a></div></div>
        </section>
      </main>

      <footer><a className="brand" href="#home"><span className="brand-mark">AC</span><span>Alejandro Cuevas</span></a><p>Backend engineering & reliable systems.</p><span>© 2026</span></footer>
    </>
  )
}

export default App
