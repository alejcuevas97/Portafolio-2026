import { useEffect, useRef, useState } from 'react'
import patinpayImage from './assets/patinpay.webp'
import profileImage from './assets/alejandro-cuevas-profile.jpg'
import BackendScrollStory from './components/BackendScrollStory'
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

const WelcomeArchitecture = ({ language }: { language: 'es' | 'en' }) => {
  const text = language === 'es'
    ? {
        title: 'Arquitectura backend, de extremo a extremo',
        caption: 'TOPOLOGÍA DE REFERENCIA · CONCEPTUAL',
        client: 'Clientes web / API',
        edge: 'DNS · CDN · WAF',
        proxy: 'Reverse proxy',
        proxyDetail: 'TLS · enrutamiento',
        balancer: 'Balanceador L7',
        balancerDetail: 'Health checks · límites',
        app: 'Pool de aplicación · Django / DRF',
        instance: 'API',
        data: 'Persistencia y trabajo asíncrono',
        primary: 'PostgreSQL · primario',
        replica: 'Réplica de lectura',
        broker: 'Redis · caché / broker',
        worker: 'Celery · workers',
        observability: 'Observabilidad',
        telemetry: 'Métricas · logs · trazas',
        delivery: 'Entrega',
        pipeline: 'CI/CD · contenedores',
        capTitle: 'El teorema CAP',
        capIntro: 'Ante una partición de red, un sistema distribuido debe priorizar:',
        consistency: 'Consistencia',
        consistencyText: 'Lecturas coherentes entre nodos.',
        availability: 'Disponibilidad',
        availabilityText: 'Responder a cada solicitud.',
        partition: 'Tolerancia a particiones',
        partitionText: 'Seguir operando ante fallos de comunicación.',
        capNote: 'La elección entre consistencia y disponibilidad depende del dominio y sus garantías; no existe una combinación universal.',
        flow: 'Flujo de solicitud y procesamiento asíncrono',
        status: 'FLUJO DE SOLICITUD · REFERENCIA',
      }
    : {
        title: 'End-to-end backend architecture',
        caption: 'REFERENCE TOPOLOGY · CONCEPTUAL',
        client: 'Web / API clients',
        edge: 'DNS · CDN · WAF',
        proxy: 'Reverse proxy',
        proxyDetail: 'TLS · routing',
        balancer: 'Layer 7 load balancer',
        balancerDetail: 'Health checks · rate limits',
        app: 'Application pool · Django / DRF',
        instance: 'API',
        data: 'Persistence & asynchronous work',
        primary: 'PostgreSQL · primary',
        replica: 'Read replica',
        broker: 'Redis · cache / broker',
        worker: 'Celery · workers',
        observability: 'Observability',
        telemetry: 'Metrics · logs · traces',
        delivery: 'Delivery',
        pipeline: 'CI/CD · containers',
        capTitle: 'The CAP theorem',
        capIntro: 'When a network partition occurs, a distributed system must prioritize:',
        consistency: 'Consistency',
        consistencyText: 'Coherent reads across nodes.',
        availability: 'Availability',
        availabilityText: 'Responding to every request.',
        partition: 'Partition tolerance',
        partitionText: 'Continue despite communication failures.',
        capNote: 'The consistency-versus-availability trade-off depends on domain guarantees; there is no universal choice.',
        flow: 'Request and asynchronous-processing flow',
        status: 'REQUEST FLOW · REFERENCE',
      }

  return (
    <section className="welcome-blueprint" aria-label={text.title}>
      <div className="blueprint-topline">
        <h2>{text.title}</h2>
        <span>{text.caption}</span>
      </div>
      <div className="blueprint-layout">
        <div className="blueprint-topology" role="img" aria-label={text.flow}>
          <svg className="blueprint-routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path className="blueprint-route" d="M20 11H43 M50 17V23 M50 34V39 M50 49V55 M50 67V73 M50 82V89 M36 65C33 72 27 73 24 78 M64 65C67 72 73 73 76 78" />
            <path className="blueprint-route blueprint-route-live" d="M20 11H43 M50 17V23 M50 34V39 M50 49V55 M50 67V73 M64 65C67 72 73 73 76 78" />
            <circle className="blueprint-packet" r="1"><animateMotion dur="2.8s" repeatCount="indefinite" path="M20 11H43 M50 17V23 M50 34V39 M50 49V55 M50 67V73" /></circle>
            <circle className="blueprint-packet blueprint-packet-async" r="1"><animateMotion begin="1.4s" dur="2.8s" repeatCount="indefinite" path="M64 65C67 72 73 73 76 78" /></circle>
          </svg>
          <div className="blueprint-layer blueprint-entry">
            <div className="blueprint-node"><span>◎</span><strong>{text.client}</strong></div>
            <div className="blueprint-node blueprint-node-accent"><span>◉</span><strong>{text.edge}</strong></div>
          </div>
          <div className="blueprint-layer blueprint-routing">
            <div className="blueprint-node"><span>N</span><strong>{text.proxy}<small>{text.proxyDetail}</small></strong></div>
            <div className="blueprint-node blueprint-node-accent"><span>⇄</span><strong>{text.balancer}<small>{text.balancerDetail}</small></strong></div>
          </div>
          <div className="blueprint-layer blueprint-app">
            <div className="blueprint-layer-title">{text.app}</div>
            {[1, 2, 3].map(instance => <div className="blueprint-instance" key={instance}><span>dj</span><strong>{text.instance} 0{instance}</strong></div>)}
          </div>
          <div className="blueprint-layer blueprint-data">
            <div className="blueprint-layer-title">{text.data}</div>
            <div className="blueprint-node blueprint-node-db"><span>♢</span><strong>{text.primary}</strong></div>
            <div className="blueprint-node blueprint-node-db"><span>↳</span><strong>{text.replica}</strong></div>
            <div className="blueprint-node blueprint-node-cache"><span>◆</span><strong>{text.broker}</strong></div>
          </div>
          <div className="blueprint-layer blueprint-ops">
            <div className="blueprint-node blueprint-node-ops"><span>◌</span><strong>{text.observability}<small>{text.telemetry}</small></strong></div>
            <div className="blueprint-node blueprint-node-ops"><span>⌘</span><strong>{text.delivery}<small>{text.pipeline}</small></strong></div>
            <div className="blueprint-node blueprint-node-worker"><span>C</span><strong>{text.worker}</strong></div>
          </div>
        </div>
        <aside className="cap-panel">
          <div className="cap-heading"><span>01 / DISTRIBUTED SYSTEMS</span><h3>{text.capTitle}</h3><p>{text.capIntro}</p></div>
          <div className="cap-triad">
            <article><b>C</b><div><strong>{text.consistency}</strong><small>{text.consistencyText}</small></div></article>
            <article><b>A</b><div><strong>{text.availability}</strong><small>{text.availabilityText}</small></div></article>
            <article><b>P</b><div><strong>{text.partition}</strong><small>{text.partitionText}</small></div></article>
          </div>
          <p className="cap-note">{text.capNote}</p>
        </aside>
      </div>
    </section>
  )
}

type Language = 'es' | 'en'
type Theme = 'dark' | 'light'

const copy = {
  es: {
    menu: 'Menú', contact: 'Contacto', home: 'Inicio', projects: 'Proyectos', lab: 'Laboratorio', stack: 'Tecnologías', certificates: 'Certificados', experience: 'Experiencia', about: 'Perfil',
    welcomeKicker: 'ALEJANDRO CUEVAS · BACKEND ENGINEERING', welcomeTitle: 'Sistemas que resisten la complejidad.', welcomeDescription: 'Arquitectura, tráfico, datos y decisiones distribuidas: una vista conceptual de cómo fluye un backend moderno.', welcomeSkip: 'Entrar al portafolio', welcomeStatus: 'ARQUITECTURA CONCEPTUAL',
    switchToDark: 'Cambiar a modo oscuro', switchToLight: 'Cambiar a modo claro',
    role: 'Desarrollador Backend', headline: ['Ingeniería de', 'sistemas backend', 'fiables.'], description: 'Construyo aplicaciones backend, APIs e integraciones con Python y Django, enfocándome en arquitectura, mantenibilidad y soluciones preparadas para producción.', explore: 'Explorar proyectos', cv: 'Descargar CV', skipStory: 'Saltar animación', indexLog: 'Escenario ilustrativo: índice creado · escaneo secuencial → búsqueda por índice. No describe un cambio en PATINPAY ni en otro proyecto.',
    philosophyKicker: 'Principios de ingeniería', philosophyTitle: 'Cómo diseño software',
    principles: [
      ['Arquitectura Backend', 'Arquitectura organizada, separación de responsabilidades y código mantenible.'], ['Ingeniería de APIs', 'APIs REST, autenticación, validación y comunicación entre sistemas.'], ['Procesamiento Asíncrono', 'Procesamiento en segundo plano con Redis y Celery.'], ['Ingeniería de Producción', 'Docker, CI/CD, despliegues y observabilidad.'],
    ],
    back: '← Volver a proyectos', caseKicker: 'Caso de estudio destacado', caseTitle: 'Construcción de una plataforma SaaS de cero a producción.', caseDescription: 'Diseñé y desarrollé en solitario una plataforma SaaS de gestión de eventos, desde cero hasta producción.',
    caseIndex: [
      ['box', 'Resumen del proyecto', 'Plataforma SaaS para gestionar eventos, compras y procesos comerciales.'],
      ['layers', 'Arquitectura del sistema', 'Separación entre interfaces, APIs, servicios y persistencia.'],
      ['api', 'Ingeniería backend', 'Django y APIs REST para lógica de negocio y validaciones.'],
      ['clock', 'Procesamiento asíncrono', 'Redis y Celery para tareas de compras y notificaciones.'],
      ['box', 'Base de datos', 'PostgreSQL como motor principal de datos.'],
    ],
    architectureTitle: 'Arquitectura del sistema', users: 'Usuarios', webApp: 'Aplicación web', integrations: 'Integraciones', infrastructure: 'Infraestructura y observabilidad', integrationText: 'Resend para notificaciones.', infrastructureText: 'CI/CD, despliegue y observabilidad con Grafana, Loki, Prometheus y Tempo.', website: 'Sitio web',
    labKicker: 'Base de conocimiento', labTitle: 'Laboratorio Backend', labIntro: 'Artículos técnicos, guías y experimentos', read: 'Leer artículo',
    labArticles: [
      ['DRF', 'Construcción de APIs REST con Django REST Framework', '3 min'],
      ['Celery', 'Tareas en segundo plano con Celery y Redis', '4 min'],
      ['PostgreSQL', 'Diseño de bases de datos PostgreSQL', '5 min'],
      ['Django', 'Arquitectura limpia en Django', '6 min'],
      ['Docker', 'Contenerización de aplicaciones Django', '4 min'],
      ['Seguridad', 'Autenticación y seguridad de APIs', '5 min'],
    ],
    stackKicker: 'Herramientas y sistemas', stackTitle: 'Mi stack tecnológico', stackDescription: 'Tecnologías que utilizo para construir sistemas estables y fiables.',
    stackGroups: [
      ['Ingeniería backend', ['Python','Django','Django REST Framework']],
      ['Datos y procesamiento', ['PostgreSQL','Redis','Celery']],
      ['Frontend', ['React','TypeScript','JavaScript','Tailwind CSS']],
      ['DevOps y observabilidad', ['Docker','Git','GitHub Actions','CI/CD','Grafana','Loki','Prometheus','Tempo']],
    ],
    certificateKicker: 'Aprendizaje continuo', certificateTitle: 'Certificados', viewCertificate: 'Ver certificado',
    experienceKicker: 'Trayectoria profesional', experienceTitle: 'Experiencia',
    experiencePatinpayRole: 'Proyectista y desarrollador · Proyecto propio', experiencePatinpayDescription: 'Diseñé y desarrollé una plataforma SaaS de gestión de eventos de cero a producción.', experiencePatinpayItems: ['Backend con Django REST Framework y autenticación JWT con roles.', 'Frontend React/Vite/PWA, pagos, webhooks y control de acceso por QR.', 'Integración de LiveKit para streaming y despliegue con Cloudflare.'],
    experienceFaritursRole: 'Proyecto web · React y TypeScript', experienceFaritursDescription: 'Desarrollo de una landing bilingüe para un servicio de transporte turístico privado en Cuba.', experienceFaritursItems: ['Interfaz responsive construida con React, TypeScript, Vite y Tailwind CSS.', 'Experiencia en español e inglés con información de excursiones y solicitudes de viaje.'],
    contactKicker: 'Contacto', contactTitle: 'Hola, soy Alejandro Cuevas.', contactDescription: 'Desarrollador Backend especializado en Python y Django. Construyo sistemas fiables, APIs robustas y soluciones mantenibles.', ctaTitle: 'Construyamos algo fiable.', ctaDescription: 'Disponible para colaborar en proyectos backend, APIs y plataformas SaaS.', availability: 'Disponible para nuevas oportunidades', footerText: 'Ingeniería backend y sistemas fiables.',
  },
  en: {
    menu: 'Menu', contact: 'Contact', home: 'Home', projects: 'Projects', lab: 'Backend Lab', stack: 'Tech Stack', certificates: 'Certificates', experience: 'Experience', about: 'About',
    welcomeKicker: 'ALEJANDRO CUEVAS · BACKEND ENGINEERING', welcomeTitle: 'Systems built for complexity.', welcomeDescription: 'Architecture, traffic, data, and distributed decisions: a conceptual view of how a modern backend flows.', welcomeSkip: 'Enter portfolio', welcomeStatus: 'CONCEPTUAL ARCHITECTURE',
    switchToDark: 'Switch to dark mode', switchToLight: 'Switch to light mode',
    role: 'Backend Developer', headline: ['Engineering', 'reliable backend', 'systems.'], description: 'I build backend applications, APIs and integrations with Python and Django, focusing on architecture, maintainability and production-ready solutions.', explore: 'Explore projects', cv: 'Download CV', skipStory: 'Skip animation', indexLog: 'Illustrative scenario: index created · sequential scan → indexed lookup. This does not describe a change in PATINPAY or any other project.',
    philosophyKicker: 'Engineering principles', philosophyTitle: 'How I engineer software',
    principles: [
      ['Backend Architecture', 'Organized architecture, separation of concerns and maintainable code.'], ['API Engineering', 'REST APIs, authentication, validation and communication between systems.'], ['Asynchronous Processing', 'Background processing with Redis and Celery.'], ['Production Engineering', 'Docker, CI/CD, deployments and observability.'],
    ],
    back: '← Back to projects', caseKicker: 'Featured case study', caseTitle: 'Building a SaaS platform from zero to production.', caseDescription: 'I designed and developed a SaaS event management platform from scratch to production.',
    caseIndex: [
      ['box', 'Project Overview', 'SaaS platform for managing events, purchases and commercial processes.'],
      ['layers', 'System Architecture', 'Separation between interfaces, APIs, services and persistence.'],
      ['api', 'Backend Engineering', 'Django and REST APIs for business logic and validation.'],
      ['clock', 'Async Processing', 'Redis and Celery for purchase and notification tasks.'],
      ['box', 'Database', 'PostgreSQL as the primary data engine.'],
    ],
    architectureTitle: 'System Architecture', users: 'Users', webApp: 'Web App', integrations: 'Integrations', infrastructure: 'Infrastructure & Observability', integrationText: 'Resend for notifications.', infrastructureText: 'CI/CD, deployment and observability with Grafana, Loki, Prometheus and Tempo.', website: 'Website',
    labKicker: 'Knowledge base', labTitle: 'Backend Lab', labIntro: 'Technical articles, guides and experiments', read: 'Read article',
    labArticles: [
      ['DRF', 'Building REST APIs with Django REST Framework', '3 min'],
      ['Celery', 'Background Tasks with Celery and Redis', '4 min'],
      ['PostgreSQL', 'PostgreSQL Database Design', '5 min'],
      ['Django', 'Clean Architecture in Django', '6 min'],
      ['Docker', 'Dockerizing Django Applications', '4 min'],
      ['Security', 'Authentication and API Security', '5 min'],
    ],
    stackKicker: 'Tools & systems', stackTitle: 'My Tech Stack', stackDescription: 'Technologies I use to build stable and reliable systems.',
    stackGroups: [
      ['Backend Engineering', ['Python','Django','Django REST Framework']],
      ['Data & Processing', ['PostgreSQL','Redis','Celery']],
      ['Frontend', ['React','TypeScript','JavaScript','Tailwind CSS']],
      ['DevOps & Observability', ['Docker','Git','GitHub Actions','CI/CD','Grafana','Loki','Prometheus','Tempo']],
    ],
    certificateKicker: 'Continuous learning', certificateTitle: 'Certificates', viewCertificate: 'View certificate',
    experienceKicker: 'Professional journey', experienceTitle: 'Experience',
    experiencePatinpayRole: 'Designer and developer · Personal project', experiencePatinpayDescription: 'I designed and developed a SaaS event management platform from scratch to production.', experiencePatinpayItems: ['Backend with Django REST Framework and JWT role-based authentication.', 'React/Vite/PWA frontend, payments, webhooks and QR-based access control.', 'LiveKit integration for streaming and Cloudflare deployment.'],
    experienceFaritursRole: 'Web project · React & TypeScript', experienceFaritursDescription: 'Development of a bilingual landing page for a private tourist transport service in Cuba.', experienceFaritursItems: ['Responsive interface built with React, TypeScript, Vite and Tailwind CSS.', 'Spanish and English experience with excursion information and trip requests.'],
    contactKicker: 'Get in touch', contactTitle: "Hi, I'm Alejandro Cuevas.", contactDescription: 'Backend Developer specialized in Python and Django. I build reliable systems, robust APIs and maintainable solutions.', ctaTitle: "Let's build something reliable.", ctaDescription: 'Available to collaborate on backend projects, APIs and SaaS platforms.', availability: 'Available for new opportunities', footerText: 'Backend engineering & reliable systems.',
  },
} as const

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem('language') === 'en' ? 'en' : 'es'))
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('theme') === 'light' ? 'light' : 'light'))
  const [welcome, setWelcome] = useState<'playing' | 'exiting' | 'done'>(() => (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'done' : 'playing'
  ))
  const welcomeSkipRef = useRef<HTMLButtonElement>(null)
  const welcomeVisible = welcome !== 'done'
  const t = copy[language]

  useEffect(() => {
    if (!welcomeVisible) return
    const previousBodyOverflow = document.body.style.overflow
    const previousHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousHtmlOverflow
    }
  }, [welcomeVisible])

  useEffect(() => {
    if (!welcomeVisible) return
    welcomeSkipRef.current?.focus()
  }, [welcomeVisible])

  useEffect(() => {
    if (welcome !== 'playing') return

    let remaining = 4200
    let startedAt = 0
    let timer = 0
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const startTimer = () => {
      if (document.hidden || motionPreference.matches || timer) return
      startedAt = Date.now()
      timer = window.setTimeout(() => setWelcome('exiting'), remaining)
    }
    const pauseTimer = () => {
      if (!timer) return
      window.clearTimeout(timer)
      timer = 0
      remaining = Math.max(0, remaining - (Date.now() - startedAt))
    }
    const onVisibilityChange = () => {
      if (document.hidden) pauseTimer()
      else startTimer()
    }
    const onMotionChange = () => {
      if (motionPreference.matches) {
        pauseTimer()
        setWelcome('done')
      } else {
        startTimer()
      }
    }

    startTimer()
    document.addEventListener('visibilitychange', onVisibilityChange)
    motionPreference.addEventListener('change', onMotionChange)
    return () => {
      pauseTimer()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      motionPreference.removeEventListener('change', onMotionChange)
    }
  }, [welcome])

  useEffect(() => {
    if (welcome !== 'exiting') return
    const timer = window.setTimeout(() => setWelcome('done'), 700)
    return () => window.clearTimeout(timer)
  }, [welcome])

  useEffect(() => {
    if (!welcomeVisible) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setWelcome('exiting')
        return
      }
      if (event.key !== 'Tab') return

      const dialog = document.querySelector<HTMLElement>('.welcome-screen')
      const focusable = dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
      if (!focusable?.length) {
        event.preventDefault()
        welcomeSkipRef.current?.focus()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [welcomeVisible])

  useEffect(() => {
    document.documentElement.lang = language
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting && setActiveSection(entry.target.id))
    }, { rootMargin: '-35% 0px -55%' })
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [language])

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(target => target.classList.add('is-visible'))
      return
    }

    document.documentElement.classList.add('scroll-reveal-ready')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        entry.target.closest('.section')?.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })

    targets.forEach((target, index) => {
      const group = target.closest('.principles, .articles, .stack-grid, .certificate-list, .case-layout, .experience-card')
      if (group) {
        const siblings = Array.from(group.querySelectorAll<HTMLElement>('[data-reveal]'))
        const position = Math.max(0, siblings.indexOf(target))
        target.style.setProperty('--reveal-delay', `${Math.min(position * 70, 280)}ms`)
      } else {
        target.style.setProperty('--reveal-delay', `${(index % 3) * 70}ms`)
      }
      observer.observe(target)
    })
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('scroll-reveal-ready')
    }
  }, [language])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'))
    if (!sections.length) return

    let frame = 0
    const updateScrollTrace = () => {
      frame = 0
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4))

      const viewportAnchor = window.innerHeight * 0.42
      let active = sections[0].id
      sections.forEach(section => {
        if (section.getBoundingClientRect().top <= viewportAnchor) active = section.id
      })
      document.documentElement.dataset.scrollSection = active
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(updateScrollTrace)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    updateScrollTrace()

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [language])

  const closeMenu = () => setMenuOpen(false)
  const changeLanguage = (next: Language) => {
    setLanguage(next)
    localStorage.setItem('language', next)
    document.documentElement.lang = next
  }
  const toggleTheme = () => setTheme(current => current === 'dark' ? 'light' : 'dark')

  const nav = [
    ['home', t.home], ['projects', t.projects], ['lab', t.lab],
    ['stack', t.stack], ['certificates', t.certificates], ['experience', t.experience], ['about', t.about],
  ]

  return (
    <>
      {welcomeVisible && (
        <div className={`welcome-screen${welcome === 'exiting' ? ' is-exiting' : ''}`} role="dialog" aria-modal="true" aria-labelledby="welcome-title">
          <div className="intro-grid" aria-hidden="true"><span /><span /><span /></div>
          <div className="welcome-frame welcome-profile">
            <div className="welcome-topbar">
              <div className="welcome-brand"><span className="brand-mark">AC</span><span>{t.welcomeKicker}</span></div>
              <button ref={welcomeSkipRef} className="welcome-skip" type="button" onClick={() => setWelcome('exiting')}>{t.welcomeSkip}<span aria-hidden="true">↗</span></button>
            </div>
            <div className="welcome-identity">
              <div className="welcome-avatar" aria-label="Alejandro Cuevas">
                <div className="welcome-avatar-orbit" />
                <img src={profileImage} alt="Alejandro Cuevas" width="300" height="300" fetchPriority="high" />
                <small>{language === 'es' ? 'Perfil técnico' : 'Technical profile'}</small>
              </div>
              <div className="welcome-intro">
                <p className="welcome-eyebrow"><span />{language === 'es' ? 'Backend Engineering' : 'Backend Engineering'}</p>
                <h1 id="welcome-title">Alejandro Cuevas</h1>
                <p>{language === 'es' ? 'Diseño APIs, datos y sistemas preparados para evolucionar.' : 'I design APIs, data, and systems prepared to evolve.'}</p>
              </div>
            </div>
            <div className="welcome-footer"><span><i />{language === 'es' ? 'INICIALIZANDO PORTAFOLIO' : 'INITIALIZING PORTFOLIO'}</span><span className="welcome-progress"><b /></span></div>
          </div>
        </div>
      )}
      <div className="portfolio-shell" inert={welcomeVisible}>
      <div className="scroll-trace" aria-hidden="true">
        <span className="scroll-trace-progress" />
        <span className="scroll-trace-node scroll-trace-node-home" />
        <span className="scroll-trace-node scroll-trace-node-stack" />
        <span className="scroll-trace-node scroll-trace-node-about" />
        <span className="scroll-trace-node scroll-trace-node-projects" />
        <span className="scroll-trace-node scroll-trace-node-lab" />
        <span className="scroll-trace-node scroll-trace-node-certificates" />
        <span className="scroll-trace-node scroll-trace-node-experience" />
        <span className="scroll-trace-node scroll-trace-node-contact" />
      </div>
      <header className="header">
        <a className="brand" href="#home" aria-label="Alejandro Cuevas"><span className="brand-mark">AC</span><span>Alejandro Cuevas</span></a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(v => !v)}>{t.menu}</button>
        <nav id="main-nav" className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary navigation">
          {nav.map(([id, label]) => <a key={id} className={activeSection === id ? 'active' : ''} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        </nav>
        <div className="header-actions"><div className="language-switch" aria-label="Language"><button type="button" className={language === 'es' ? 'active' : ''} onClick={() => changeLanguage('es')}>ES</button><span>/</span><button type="button" className={language === 'en' ? 'active' : ''} onClick={() => changeLanguage('en')}>EN</button></div><button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark} aria-pressed={theme === 'dark'} title={theme === 'dark' ? t.switchToLight : t.switchToDark}>{theme === 'dark' ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/></svg>}</button><a className="contact-button" href="#contact" onClick={closeMenu}>{t.contact} <Arrow /></a></div>
      </header>
      <BackendScrollStory />

      <main>
        <section className="hero-section" id="home">
          <canvas className="backend-story-canvas" data-story-canvas="slow" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow"><span /> {t.role}</p>
            <h1>{t.headline[0]}<br />{t.headline[1]}<br /><em>{t.headline[2]}</em></h1>
            <p className="hero-description">{t.description}</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">{t.explore} <Arrow /></a>
              <a className="button secondary" href="/Alejandro-Cuevas-CV.pdf" download="Alejandro-Cuevas-CV.pdf">{t.cv} <span aria-hidden="true">↓</span></a>
              <a className="story-skip-link" href="#stack" onClick={() => window.dispatchEvent(new Event('backend-story-skip'))}>{t.skipStory} ↓</a>
            </div>
            <div className="tech-row" aria-label="Primary technologies"><span>Python</span><span>Django</span><span>DRF</span><span>PostgreSQL</span></div>
            <div className="hero-meta"><span>Trinidad, Cuba · Remote</span><span><i /> {t.availability}</span></div>
          </div>
          <div className="hero-architecture"><WelcomeArchitecture language={language} /></div>
        </section>

        <section className="stack section" id="stack">
          <canvas className="backend-story-canvas" data-story-canvas="index" aria-hidden="true" />
          <div className="section-heading" data-reveal><p className="kicker">{t.stackKicker}</p><h2>{t.stackTitle}</h2><p>{t.stackDescription}</p></div>
          <div className="stack-grid">
            {t.stackGroups.map(([title, items]) => <article data-reveal key={title}><h3>{title}</h3><div className="stack-items">{Array.from(items).map(item => <span key={item}>{item}</span>)}</div></article>)}
          </div>
          <p className="backend-index-log"><i aria-hidden="true" />{t.indexLog}</p>
        </section>

        <section className="philosophy section" id="about">
          <div className="section-heading" data-reveal><p className="kicker">{t.philosophyKicker}</p><h2>{t.philosophyTitle}</h2></div>
          <div className="principles">
            {[
              ['01', 'layers', t.principles[0][0], t.principles[0][1]],
              ['02', 'api', t.principles[1][0], t.principles[1][1]],
              ['03', 'clock', t.principles[2][0], t.principles[2][1]],
              ['04', 'shield', t.principles[3][0], t.principles[3][1]],
            ].map(([num, icon, title, text]) => <article className="principle" data-reveal key={num}><div className="principle-top"><span>{num}</span><Icon name={icon} /></div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section className="case-study section" id="projects">
          <a className="back-link" href="#home" data-reveal>{t.back}</a>
          <div className="case-layout">
            <div className="case-copy" data-reveal>
              <p className="kicker">{t.caseKicker}</p>
              <h2><strong>PATINPAY</strong> — {t.caseTitle}</h2>
              <p>{t.caseDescription}</p>
              <div className="tags"><span>Python</span><span>Django</span><span>React</span><span>PostgreSQL</span><span>Redis</span><span>Celery</span><span>Docker</span><span>GitHub Actions</span><span>CI/CD</span><span>Grafana</span><span>Loki</span><span>Prometheus</span><span>Tempo</span></div>
            </div>
            <div className="patinpay-mark" data-reveal><img src={patinpayImage} alt="Competidores de patinaje representando PATINPAY" width="812" height="768" loading="lazy" decoding="async" /></div>
          </div>
          <div className="case-grid" data-reveal>
            <aside className="case-index">
              {t.caseIndex.map(([icon, title, text]) => <article key={title}><Icon name={icon}/><div><h3>{title}</h3><p>{text}</p></div></article>)}
            </aside>
            <div className="system-diagram">
              <p className="diagram-title">{t.architectureTitle}</p>
              <div className="system-users"><div>♟</div><span>{t.users}</span></div>
              <div className="system-browser"><div>▣</div><span>{t.webApp}</span></div>
              <div className="system-api"><div>&lt;/&gt;</div><span>API</span></div>
              <div className="system-line"><span /><span /><span /></div>
              <div className="system-django"><span className="django-mark">dj</span> Django</div>
              <div className="system-services"><div>♢<span>PostgreSQL</span></div><div className="redis-service">◆<span>Redis</span></div><div>C<span>Celery</span></div></div>
            </div>
          </div>
          <div className="case-foot" data-reveal><div><strong>{t.integrations}</strong><p>{t.integrationText}</p></div><div><strong>{t.infrastructure}</strong><p>{t.infrastructureText}</p></div><a className="button primary" href="https://patinpay-frontend.pages.dev" target="_blank" rel="noreferrer">{t.website} <Arrow /></a></div>
        </section>

        <section className="lab section" id="lab">
          <div className="lab-heading" data-reveal><div><p className="kicker">{t.labKicker}</p><h2>{t.labTitle}</h2></div><a href="#lab">{t.labIntro} <Arrow /></a></div>
          <div className="articles">
            {t.labArticles.map(([category, title, time], index) => <article className="article-card" data-reveal key={title}><div className="code-preview"><div className="code-dots"><i/><i/><i/></div><pre><code>{index === 0 ? 'class TaskViewSet:\n    queryset = Task.objects.all()' : index === 1 ? '@shared_task\ndef notify_user(user_id):\n    send_notification(user_id)' : 'SELECT * FROM systems\nWHERE status = \'production\';'}</code></pre></div><div className="article-meta"><span>{category}</span><span>{language === 'es' ? `${time} de lectura` : `${time} read`}</span></div><h3>{title}</h3><a href="#lab">{t.read} <Arrow /></a></article>)}
          </div>
        </section>

        <section className="certificates section" id="certificates">
          <div className="section-heading" data-reveal><p className="kicker">{t.certificateKicker}</p><h2>{t.certificateTitle}</h2></div>
          <div className="certificate-list">
            {[
              ['Python Django Full Stack Development: Build Modern Web App', 'Sayman Creative Institute', '/certificates/UC-ff9c7bc7-aa59-42e1-b4d4-5887b3f7aacb.pdf'],
              ['Maestría en JavaScript: Desde Principiante Hasta Experto', 'Lubutech Dev', '/certificates/UC-ea1c6779-cc13-4410-bfb7-6b35bbeb6673.pdf'],
              ['SQL: Creación de Bases de Datos (De cero a profesional)', 'DataBoosters Academy', '/certificates/UC-767b4f26-a81a-4d0d-a103-9e37741bc955.pdf'],
              ['Máster en Diseño Web con Inteligencia Artificial 2026', 'Renato Jesús Yacolca Neyra', '/certificates/UC-3d4ec921-7592-45e3-ba2e-654bae1f694e.pdf'],
            ].map(([title, issuer, pdf]) => <a className="certificate-link" data-reveal href={pdf} target="_blank" rel="noreferrer" key={title}><span><strong>{title}</strong><small>{issuer}</small></span><b>{t.viewCertificate} <Arrow /></b></a>)}
          </div>
        </section>

        <section className="experience section" id="experience">
          <div className="section-heading" data-reveal><p className="kicker">{t.experienceKicker}</p><h2>{t.experienceTitle}</h2></div>
          <article className="experience-card" data-reveal><div className="experience-role"><span className="role-dot"/><div><h3>PATINPAY</h3><p>{t.experiencePatinpayRole}</p></div></div><div className="experience-copy"><p>{t.experiencePatinpayDescription}</p><ul>{t.experiencePatinpayItems.map(item => <li key={item}>{item}</li>)}</ul><div className="project-links"><a href="https://patinpay-frontend.pages.dev" target="_blank" rel="noreferrer">{t.website} <Arrow /></a></div></div></article>
          <article className="experience-card" data-reveal><div className="experience-role"><span className="role-dot"/><div><h3>FariTurs</h3><p>{t.experienceFaritursRole}</p></div></div><div className="experience-copy"><p>{t.experienceFaritursDescription}</p><ul>{t.experienceFaritursItems.map(item => <li key={item}>{item}</li>)}</ul><div className="project-links"><a href="https://fariturs.pages.dev" target="_blank" rel="noreferrer">{t.website} <Arrow /></a></div></div></article>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-grid"><div data-reveal><p className="kicker">{t.contactKicker}</p><h2>{t.contactTitle}</h2><p>{t.contactDescription}</p>          <div className="contact-links"><a href="https://linkedin.com/in/alejandro-cuevas" target="_blank" rel="noreferrer">in <span>LinkedIn</span></a><a href="https://github.com/alejcuevas97" target="_blank" rel="noreferrer">⌘ <span>GitHub</span></a><a href="mailto:alejcuevas97@gmail.com">@ <span>Email</span></a></div><a className="button secondary" href="/Alejandro-Cuevas-CV.pdf" download="Alejandro-Cuevas-CV.pdf">{t.cv} <span>↓</span></a></div><div className="contact-cta" data-reveal><h2>{t.ctaTitle}</h2><p>{t.ctaDescription}</p><div className="availability"><span/> {t.availability}</div><a className="email-link" href="mailto:alejcuevas97@gmail.com">{t.contact} <Arrow /></a></div></div>
        </section>
      </main>

      <footer data-reveal><a className="brand" href="#home"><span className="brand-mark">AC</span><span>Alejandro Cuevas</span></a><p>{t.footerText}</p><span>© 2026</span></footer>
      </div>
    </>
  )
}

export default App
