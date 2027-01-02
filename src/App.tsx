import { useEffect, useRef, useState } from 'react'
import patinpayImage from './assets/patinpay.webp'
import BackendScrollStory from './components/BackendScrollStory'
import './App.css'

const profileImage = '/images/alejandro-cuevas-profile-320.webp'
const profileImageSrcSet = '/images/alejandro-cuevas-profile-320.webp 320w, /images/alejandro-cuevas-profile-480.webp 480w'
const profileImageSizes = '(max-width: 600px) 240px, (max-width: 900px) 260px, 300px'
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

type Language = 'es' | 'en'

const copy = {
  es: {
    menu: 'Menú', contact: 'Contacto', home: 'Inicio', about: 'Perfil', engineering: 'Ingeniería', projects: 'Proyectos', experience: 'Experiencia', certificates: 'Certificados', stack: 'Tecnologías',
    primaryNavigation: 'Navegación principal', languageLabel: 'Idioma', welcomeKicker: 'ALEJANDRO CUEVAS GONZÁLEZ · INGENIERÍA BACKEND', welcomeTitle: 'Sistemas que resisten la complejidad.', welcomeDescription: 'Arquitectura, tráfico, datos y decisiones distribuidas: una vista conceptual de cómo fluye un backend moderno.', welcomeSkip: 'Entrar al portafolio', welcomeStatus: 'ARQUITECTURA CONCEPTUAL', welcomeRole: 'Ingeniería backend', welcomeProgress: 'INICIANDO PORTAFOLIO',
    role: 'INGENIERO DE SOFTWARE', headline: ['Construyo software', 'que resuelve problemas', 'reales.'], description: 'Ingeniero de software con enfoque backend. Desarrollo aplicaciones, APIs y productos digitales fiables con Python, Django y prácticas modernas de ingeniería.', explore: 'Ver proyectos', cv: 'Descargar CV', indexLog: 'Escenario ilustrativo: índice creado · escaneo secuencial → búsqueda por índice. No describe un cambio en PATINPAY ni en otro proyecto.',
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
    caseSections: ['Resumen', 'Arquitectura', 'Backend', 'Base de datos', 'Autenticación', 'Procesamiento asíncrono', 'Integraciones', 'CI/CD y observabilidad', 'Aprendizajes'],
    caseNavigationLabel: 'Secciones del caso de estudio de PATINPAY', architectureGroupLabel: 'Componentes de la arquitectura de PATINPAY', architectureTitleLab: 'Laboratorio de arquitectura · PATINPAY',
    selectedComponent: 'Componente seleccionado', technology: 'Tecnología', responsibility: 'Responsabilidad', detailDescription: 'Descripción', decisions: 'Decisiones', relations: 'Relaciones',
    frontendCommunication: 'Interfaz · comunicación con la API', backendBusiness: 'API · lógica de negocio · autenticación', modelsRelations: 'Modelos y relaciones', queuesTasks: 'Colas y tareas asíncronas', infrastructureShort: 'Docker · CI/CD · Observabilidad',
    projectTypePatinpay: 'Producto completo · Ingeniería backend', projectTypeFariTurs: 'Solución web · Frontend', architectureLabReference: 'Laboratorio de arquitectura',
    architectureTitle: 'Arquitectura del sistema', users: 'Usuarios', webApp: 'Aplicación web', integrations: 'Integraciones', infrastructure: 'Infraestructura y observabilidad', integrationText: 'Resend para notificaciones.', infrastructureText: 'CI/CD, despliegue y observabilidad con Grafana, Loki, Prometheus y Tempo.', website: 'Sitio web',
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
    contactKicker: 'Contacto', contactTitle: 'Hola, soy Alejandro Cuevas González.', contactDescription: 'Ingeniero de software con enfoque backend, especializado en Python y Django. Construyo aplicaciones, APIs y productos digitales mantenibles.', ctaTitle: '¿Tienes un proyecto desafiante? Hablemos.', ctaDescription: 'Disponible para colaborar en proyectos backend, APIs y plataformas SaaS.', availability: 'Disponible para nuevas oportunidades', footerText: 'Ingeniería de software enfocada en backend y sistemas fiables.',
  },
  en: {
    menu: 'Menu', contact: 'Contact', home: 'Home', about: 'About', engineering: 'Engineering', projects: 'Projects', experience: 'Experience', certificates: 'Certificates', stack: 'Stack',
    primaryNavigation: 'Primary navigation', languageLabel: 'Language', welcomeKicker: 'ALEJANDRO CUEVAS GONZÁLEZ · BACKEND ENGINEERING', welcomeTitle: 'Systems built for complexity.', welcomeDescription: 'Architecture, traffic, data, and distributed decisions: a conceptual view of how a modern backend flows.', welcomeSkip: 'Enter portfolio', welcomeStatus: 'CONCEPTUAL ARCHITECTURE', welcomeRole: 'Backend engineering', welcomeProgress: 'INITIALIZING PORTFOLIO',
    role: 'SOFTWARE ENGINEER', headline: ['I build software', 'that solves real', 'problems.'], description: 'Backend-focused software engineer building reliable applications, APIs and digital products with Python, Django and modern engineering practices.', explore: 'Explore projects', cv: 'Download CV', skipStory: 'Skip animation', indexLog: 'Illustrative scenario: index created · sequential scan → indexed lookup. This does not describe a change in PATINPAY or any other project.',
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
    caseSections: ['Overview', 'Architecture', 'Backend', 'Database', 'Authentication', 'Async Processing', 'Integrations', 'CI/CD & Observability', 'Lessons Learned'],
    caseNavigationLabel: 'PATINPAY case study sections', architectureGroupLabel: 'PATINPAY architecture components', architectureTitleLab: 'Architecture Lab · PATINPAY',
    selectedComponent: 'Selected component', technology: 'Technology', responsibility: 'Responsibility', detailDescription: 'Description', decisions: 'Decisions', relations: 'Relations',
    frontendCommunication: 'UI · API communication', backendBusiness: 'API · business logic · auth', modelsRelations: 'Models & relations', queuesTasks: 'Queues & async tasks', infrastructureShort: 'Docker · CI/CD · Observability',
    projectTypePatinpay: 'Full product · Backend engineering', projectTypeFariTurs: 'Web solution · Frontend', architectureLabReference: 'Architecture Lab',
    architectureTitle: 'System Architecture', users: 'Users', webApp: 'Web App', integrations: 'Integrations', infrastructure: 'Infrastructure & Observability', integrationText: 'Resend for notifications.', infrastructureText: 'CI/CD, deployment and observability with Grafana, Loki, Prometheus and Tempo.', website: 'Website',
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
    contactKicker: 'Get in touch', contactTitle: "Hi, I'm Alejandro Cuevas González.", contactDescription: 'Backend-focused Software Engineer specialized in Python and Django. I build reliable applications, robust APIs and maintainable digital products.', ctaTitle: "Have a challenging project in mind? Let's talk.", ctaDescription: 'Available to collaborate on backend projects, APIs and SaaS platforms.', availability: 'Available for new opportunities', footerText: 'Backend-focused software engineering & reliable systems.',
  },
} as const

function ArchitectureDetails({ active, language }: { active: string; language: Language }) {
  const details = {
    frontend: {
      name: 'React Frontend', technology: 'React · Vite · PWA',
      es: ['Presenta la interfaz y orquesta las interacciones del usuario.', 'Se comunica con el backend mediante APIs para gestionar eventos, compras y acceso.', 'Mantiene la interfaz separada de la lógica del servidor y consume contratos REST.', 'Envía solicitudes a Django REST Framework y recibe datos de operación y autenticación.'],
      en: ['Presents the interface and coordinates user interactions.', 'Communicates with the backend through APIs for event, purchase and access workflows.', 'Keeps the interface separate from server logic and consumes REST contracts.', 'Sends requests to Django REST Framework and receives operational and authentication data.'],
    },
    django: {
      name: 'Django REST Framework', technology: 'Python · Django · DRF',
      es: ['Expone APIs, valida operaciones y centraliza la lógica de negocio.', 'Organiza autenticación, permisos y procesos de la plataforma dentro de una aplicación backend mantenible.', 'Usa Django como base de dominio y DRF para construir el contrato HTTP de forma explícita.', 'Recibe solicitudes del frontend y coordina PostgreSQL, Redis y Celery según el caso de uso.'],
      en: ['Exposes APIs, validates operations and centralizes business logic.', 'Organizes authentication, permissions and platform workflows in a maintainable backend application.', 'Uses Django as the domain foundation and DRF to define the HTTP contract explicitly.', 'Receives frontend requests and coordinates PostgreSQL, Redis and Celery as needed.'],
    },
    postgres: {
      name: 'PostgreSQL', technology: 'PostgreSQL',
      es: ['Persiste modelos, relaciones y datos operativos.', 'Actúa como fuente principal de datos para la plataforma y las operaciones de negocio.', 'Se utiliza como motor relacional para representar relaciones y mantener integridad.', 'Recibe operaciones desde Django REST Framework para consultas y persistencia.'],
      en: ['Persists models, relationships and operational data.', 'Acts as the primary data source for the platform and business operations.', 'Provides a relational engine to represent relationships and preserve integrity.', 'Receives queries and persistence operations from Django REST Framework.'],
    },
    async: {
      name: 'Redis / Celery', technology: 'Redis · Celery',
      es: ['Coordina procesamiento en segundo plano y tareas asíncronas.', 'Permite separar tareas que pueden ejecutarse fuera del ciclo inmediato de una petición HTTP.', 'Redis actúa como infraestructura de cola; Celery ejecuta y organiza las tareas.', 'Django puede publicar trabajo cuando una operación requiere procesamiento asíncrono.'],
      en: ['Coordinates background processing and asynchronous tasks.', 'Separates work that can run outside the immediate HTTP request cycle.', 'Redis provides queue infrastructure; Celery schedules and runs tasks.', 'Django can enqueue work when an operation requires asynchronous processing.'],
    },
    devops: {
      name: language === 'es' ? 'Infraestructura y operaciones' : 'Infrastructure & Operations', technology: 'Docker · GitHub Actions · CI/CD · Observability',
      es: ['Empaqueta, despliega y ayuda a observar el sistema.', 'Agrupa prácticas para llevar cambios a producción y revisar el comportamiento de la plataforma.', 'Docker proporciona un entorno reproducible; CI/CD automatiza validaciones y despliegues; la observabilidad aporta señales operativas.', 'Acompaña al frontend, backend, PostgreSQL, Redis y Celery.'],
      en: ['Packages, deploys and helps monitor the system.', 'Groups practices for shipping changes and reviewing platform behavior in production.', 'Docker provides a reproducible environment; CI/CD automates checks and deployments; observability provides operational signals.', 'Supports the frontend, backend, PostgreSQL, Redis and Celery.'],
    },
  } as const
  const detail = details[active as keyof typeof details] ?? details.django
  const [responsibility, description, decisions, relations] = detail[language]
  return (
    <aside className="architecture-detail" aria-live="polite">
      <p className="architecture-detail-kicker">{copy[language].selectedComponent}</p>
      <h3>{detail.name}</h3>
      <dl>
        <div><dt>{copy[language].technology}</dt><dd>{detail.technology}</dd></div>
        <div><dt>{copy[language].responsibility}</dt><dd>{responsibility}</dd></div>
        <div><dt>{copy[language].detailDescription}</dt><dd>{description}</dd></div>
        <div><dt>{copy[language].decisions}</dt><dd>{decisions}</dd></div>
        <div><dt>{copy[language].relations}</dt><dd>{relations}</dd></div>
      </dl>
    </aside>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [activeArchitecture, setActiveArchitecture] = useState('django')
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem('language') === 'en' ? 'en' : 'es'))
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

    let remaining = 2800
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
    const timer = window.setTimeout(() => setWelcome('done'), 750)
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
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        setActiveSection(entry.target.id)
        document.documentElement.dataset.scrollSection = entry.target.id
      })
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
      const group = target.closest('.principles, .stack-grid, .certificate-list, .case-layout, .experience-card')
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
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'))
    const main = document.querySelector('main')
    if (!sections.length || !main) return

    let frame = 0
    let maxScroll = 1
    const refreshScrollRange = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    }
    const updateScrollTrace = () => {
      frame = 0
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4))
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(updateScrollTrace)
    }

    const onResize = () => {
      refreshScrollRange()
      schedule()
    }

    window.addEventListener('scroll', schedule, { passive: true })
    const resizeObserver = new ResizeObserver(() => {
      refreshScrollRange()
      schedule()
    })
    resizeObserver.observe(main)
    window.addEventListener('resize', onResize)
    refreshScrollRange()
    updateScrollTrace()

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', onResize)
      resizeObserver.disconnect()
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [language])

  const closeMenu = () => setMenuOpen(false)
  const changeLanguage = (next: Language) => {
    setLanguage(next)
    localStorage.setItem('language', next)
    document.documentElement.lang = next
  }
  const nav = [
    ['home', t.home], ['engineering', t.engineering], ['about', t.about], ['projects', t.projects],
    ['certificates', t.certificates], ['experience', t.experience], ['contact', t.contact],
  ]

  return (
    <>
      {welcomeVisible && (
        <div className={`welcome-screen${welcome === 'exiting' ? ' is-exiting' : ''}`} role="dialog" aria-modal="true" aria-labelledby="welcome-title">
          <div className="welcome-backdrop" aria-hidden="true">
            <img src={profileImage} srcSet={profileImageSrcSet} sizes="100vw" alt="" width="480" height="480" fetchPriority="high" />
          </div>
          <div className="intro-grid" aria-hidden="true"><span /><span /><span /></div>
          <div className="welcome-frame welcome-profile">
            <div className="welcome-topbar">
              <div className="welcome-brand"><span className="brand-mark">AC</span><span>{t.welcomeKicker}</span></div>
              <button ref={welcomeSkipRef} className="welcome-skip" type="button" onClick={() => setWelcome('exiting')}>{t.welcomeSkip}<span aria-hidden="true">↗</span></button>
            </div>
            <div className="welcome-identity">
              <div className="welcome-avatar" aria-label="Alejandro Cuevas González">
                <div className="welcome-avatar-orbit" />
                <img src={profileImage} srcSet={profileImageSrcSet} sizes={profileImageSizes} alt="Alejandro Cuevas González" width="300" height="300" fetchPriority="high" />
              </div>
              <div className="welcome-intro">
                <p className="welcome-eyebrow"><span />{t.welcomeRole}</p>
                <h1 id="welcome-title">Alejandro Cuevas González</h1>
                <p>{t.welcomeDescription}</p>
              </div>
            </div>
            <div className="welcome-footer"><span><i />{t.welcomeProgress}</span><span className="welcome-progress"><b /></span></div>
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
        <span className="scroll-trace-node scroll-trace-node-certificates" />
        <span className="scroll-trace-node scroll-trace-node-experience" />
        <span className="scroll-trace-node scroll-trace-node-contact" />
      </div>
      <header className="header">
        <a className="brand" href="#home" aria-label="Alejandro Cuevas González"><span className="brand-mark">AC</span><span>Alejandro Cuevas González</span></a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(v => !v)}>{t.menu}</button>
        <nav id="main-nav" className={menuOpen ? 'nav open' : 'nav'} aria-label={t.primaryNavigation}>
          {nav.map(([id, label]) => <a key={id} className={activeSection === id ? 'active' : ''} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label={t.languageLabel}>
            <button type="button" className={language === 'es' ? 'active' : ''} onClick={() => changeLanguage('es')}>ES</button>
            <span>/</span>
            <button type="button" className={language === 'en' ? 'active' : ''} onClick={() => changeLanguage('en')}>EN</button>
          </div>
          <a className="contact-button" href="#contact" onClick={closeMenu}>{t.contact} <Arrow /></a>
        </div>
      </header>
      <BackendScrollStory />

      <main>
        <section className="hero-section" id="home">
          <canvas className="backend-story-canvas" data-story-canvas="slow" aria-hidden="true" />
          <aside className="hero-portrait" aria-label={language === 'es' ? 'Perfil profesional de Alejandro Cuevas González' : 'Alejandro Cuevas González professional profile'}>
            <img src={profileImage} srcSet={profileImageSrcSet} sizes="(max-width: 900px) 100vw, 72vw" alt="" width="480" height="480" fetchPriority="high" />
            <div className="hero-portrait-caption">
              <span>{language === 'es' ? 'INGENIERÍA BACKEND' : 'BACKEND ENGINEERING'}</span>
              <strong>Python <i /> Django <i /> APIs</strong>
            </div>
          </aside>
          <div className="hero-copy">
            <p className="eyebrow"><span /> {t.role}</p>
            <h1>{t.headline[0]}<br />{t.headline[1]}<br /><em>{t.headline[2]}</em></h1>
            <p className="hero-description">{t.description}</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">{t.explore} <Arrow /></a>
              <a className="button secondary" href="/Alejandro-Cuevas-CV.pdf" download="Alejandro-Cuevas-CV.pdf">{t.cv} <span aria-hidden="true">↓</span></a>
            </div>
            <div className="tech-row" aria-label={language === 'es' ? 'Tecnologías principales' : 'Primary technologies'}><span>Python</span><span>Django</span><span>DRF</span><span>PostgreSQL</span></div>
            <div className="hero-meta"><span>{language === 'es' ? 'Trinidad, Cuba · Remoto' : 'Trinidad, Cuba · Remote'}</span><span><i /> {t.availability}</span></div>
          </div>
        </section>

        <section className="stack section" id="engineering">
          <canvas className="backend-story-canvas" data-story-canvas="index" aria-hidden="true" />
          <div className="section-heading" data-reveal><p className="kicker">{t.stackKicker}</p><h2>{t.stackTitle}</h2><p>{t.stackDescription}</p></div>
          <div className="stack-grid">
            {t.stackGroups.map(([title, items]) => <article data-reveal key={title}><h3>{title}</h3><div className="stack-items">{Array.from(items).map(item => <span key={item}>{item}</span>)}</div></article>)}
          </div>
          <p className="backend-index-log"><i aria-hidden="true" />{t.indexLog}</p>
        </section>

        <section className="philosophy section" id="about">
          <div className="about-layout">
            <div className="section-heading" data-reveal>
              <p className="kicker">{language === 'es' ? 'Perfil profesional' : 'Professional profile'}</p>
              <h2>{language === 'es' ? 'Construyo software que resuelve problemas reales.' : 'I build software that solves real problems.'}</h2>
            </div>
            <div className="about-copy" data-reveal>
              <p>{language === 'es' ? 'Soy creador y antiguo CTO de PATINPAY, una plataforma SaaS que desarrollé desde cero hasta producción. Trabajo principalmente en backend, diseño de APIs, lógica de negocio y sistemas mantenibles con Python y Django.' : 'I am the creator and former CTO of PATINPAY, a SaaS platform I developed from scratch to production. I mainly work across backend engineering, API design, business logic and maintainable systems with Python and Django.'}</p>
              <p>{language === 'es' ? 'Mi experiencia incluye trabajar en productos completos: integración con PostgreSQL, Redis y Celery, autenticación, despliegues con Docker y CI/CD, y observabilidad en entornos de producción.' : 'My experience includes working across complete products: PostgreSQL integration, Redis and Celery, authentication, Docker and CI/CD deployments, and observability in production environments.'}</p>
              <div className="about-links">
                <a href="https://linkedin.com/in/alejandro-cuevas" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
                <a href="https://github.com/alejcuevas97" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
              </div>
            </div>
          </div>
          <div className="section-heading philosophy-heading" data-reveal><p className="kicker">{t.philosophyKicker}</p><h2>{t.philosophyTitle}</h2></div>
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
          <div className="case-study-header" data-reveal>
            <p className="kicker">{language === 'es' ? 'Estudio de caso principal' : 'Primary case study'}</p>
            <h2>PATINPAY</h2>
            <p>{language === 'es' ? 'Una plataforma SaaS diseñada y desarrollada desde cero hasta producción para la gestión de eventos.' : 'A SaaS platform designed and developed from scratch to production for event management.'}</p>
          </div>
          <nav className="case-study-nav" aria-label={t.caseNavigationLabel} data-reveal>
            {t.caseSections.map((item, index) => <a href="#case-study-details" key={item}><span>{String(index + 1).padStart(2,'0')}</span>{item}</a>)}
          </nav>
          <div className="case-study-details" id="case-study-details">
            <article data-reveal><p className="kicker">01 · {t.caseSections[0]}</p><h3>{language === 'es' ? 'Producto completo, construido desde cero' : 'A complete product, built from scratch'}</h3><p>{language === 'es' ? 'PATINPAY reúne interfaces web, APIs, persistencia, procesamiento asíncrono e infraestructura para operaciones de eventos.' : 'PATINPAY combines web interfaces, APIs, persistence, asynchronous processing and infrastructure for event operations.'}</p></article>
            <article data-reveal><p className="kicker">02 · {t.caseSections[1]}</p><h3>{language === 'es' ? 'Arquitectura modular orientada al dominio' : 'Domain-oriented modular architecture'}</h3><p>{language === 'es' ? <>El sistema separa interfaz React, API Django/DRF, PostgreSQL y procesamiento Redis/Celery. Las decisiones concretas se pueden explorar en el {t.architectureLabReference}.</> : 'The system separates React UI, Django/DRF API, PostgreSQL and Redis/Celery processing. Concrete decisions can be explored in Architecture Lab.'}</p></article>
            <article data-reveal><p className="kicker">03 · {t.caseSections[2]}</p><h3>Python · Django · Django REST Framework</h3><p>{language === 'es' ? 'La implementación backend incluye APIs REST, autenticación JWT con roles, lógica de negocio y validaciones.' : 'The backend implementation includes REST APIs, role-based JWT authentication, business logic and validation.'}</p></article>
            <article data-reveal><p className="kicker">04 · {t.caseSections[3]}</p><h3>PostgreSQL</h3><p>{language === 'es' ? 'El proyecto utiliza PostgreSQL como motor principal de datos para modelos y relaciones del dominio.' : 'The project uses PostgreSQL as the primary data engine for domain models and relationships.'}</p></article>
            <article data-reveal><p className="kicker">05 · {language === 'es' ? 'Autenticación y seguridad' : 'Authentication & Security'}</p><h3>{language === 'es' ? 'Autenticación basada en roles' : 'Role-based authentication'}</h3><p>{language === 'es' ? 'El backend implementa autenticación JWT y control de acceso por roles dentro de la plataforma.' : 'The backend implements JWT authentication and role-based access control within the platform.'}</p></article>
            <article data-reveal><p className="kicker">06 · {t.caseSections[5]}</p><h3>Redis · Celery</h3><p>{language === 'es' ? 'Redis y Celery se utilizan para tareas en segundo plano relacionadas con compras y notificaciones.' : 'Redis and Celery support background tasks related to purchases and notifications.'}</p></article>
            <article data-reveal><p className="kicker">07 · {t.caseSections[6]}</p><h3>Payments · Webhooks · QR · LiveKit</h3><p>{language === 'es' ? 'La plataforma integra pagos, webhooks, control de acceso por QR y LiveKit para streaming.' : 'The platform integrates payments, webhooks, QR-based access control and LiveKit for streaming.'}</p></article>
            <article data-reveal><p className="kicker">08 · {t.caseSections[7]}</p><h3>Docker · GitHub Actions · Grafana · Loki · Prometheus · Tempo</h3><p>{language === 'es' ? 'El despliegue incluye Docker y GitHub Actions, con observabilidad mediante Grafana, Loki, Prometheus y Tempo.' : 'Deployment includes Docker and GitHub Actions, with observability through Grafana, Loki, Prometheus and Tempo.'}</p></article>
            <article data-reveal><p className="kicker">09 · {language === 'es' ? 'Retos y aprendizajes' : 'Challenges & Lessons'}</p><h3>{language === 'es' ? 'Aprendizajes de construir un producto real' : 'Lessons from building a real product'}</h3><p>{language === 'es' ? 'El proyecto fue una experiencia completa de producto: integración de backend, frontend, datos, tareas asíncronas y operación en producción. El detalle de capturas, endpoints y métricas se completa únicamente con evidencia disponible.' : 'The project was a complete product experience across backend, frontend, data, async tasks and production operation. Screenshots, endpoints and metrics will be completed only with available evidence.'}</p></article>
          </div>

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
            <div className="architecture-lab">
              <p className="diagram-title">{t.architectureTitleLab}</p>
              <div className="architecture-lab-grid">
                <div className="architecture-lab-flow" role="group" aria-label={t.architectureGroupLabel}>
                  <button type="button" className={`architecture-node${activeArchitecture === 'frontend' ? ' is-active' : ''}`} onClick={() => setActiveArchitecture('frontend')}><span>01</span><div><strong>React Frontend</strong><small>{t.frontendCommunication}</small></div></button>
                  <span className="architecture-connector" aria-hidden="true">↓</span>
                  <button type="button" className={`architecture-node architecture-node-primary${activeArchitecture === 'django' ? ' is-active' : ''}`} onClick={() => setActiveArchitecture('django')}><span>02</span><div><strong>Django REST Framework</strong><small>{t.backendBusiness}</small></div></button>
                  <div className="architecture-branches">
                    <button type="button" className={`architecture-node${activeArchitecture === 'postgres' ? ' is-active' : ''}`} onClick={() => setActiveArchitecture('postgres')}><span>03</span><div><strong>PostgreSQL</strong><small>{t.modelsRelations}</small></div></button>
                    <button type="button" className={`architecture-node${activeArchitecture === 'async' ? ' is-active' : ''}`} onClick={() => setActiveArchitecture('async')}><span>04</span><div><strong>Redis / Celery</strong><small>{t.queuesTasks}</small></div></button>
                  </div>
                  <span className="architecture-connector architecture-connector-devops" aria-hidden="true">↕</span>
                  <button type="button" className={`architecture-node${activeArchitecture === 'devops' ? ' is-active' : ''}`} onClick={() => setActiveArchitecture('devops')}><span>05</span><div><strong>{language === 'es' ? 'Infraestructura' : 'Infrastructure'}</strong><small>{t.infrastructureShort}</small></div></button>
                </div>
                <ArchitectureDetails active={activeArchitecture} language={language} />
              </div>
            </div>
          </div>
          <div className="case-foot" data-reveal><div><strong>{t.integrations}</strong><p>{t.integrationText}</p></div><div><strong>{t.infrastructure}</strong><p>{t.infrastructureText}</p></div><a className="button primary" href="https://patinpay-frontend.pages.dev" target="_blank" rel="noreferrer">{t.website} <Arrow /></a></div>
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
          <article className="experience-card" data-reveal><div className="experience-role"><span className="role-dot"/><div><span className="project-type">{t.projectTypePatinpay}</span><h3>PATINPAY</h3><p>{t.experiencePatinpayRole}</p></div></div><div className="experience-copy"><p>{t.experiencePatinpayDescription}</p><ul>{t.experiencePatinpayItems.map(item => <li key={item}>{item}</li>)}</ul><div className="project-links"><a href="https://patinpay-frontend.pages.dev" target="_blank" rel="noreferrer">{t.website} <Arrow /></a></div></div></article>
          <article className="experience-card" data-reveal><div className="experience-role"><span className="role-dot"/><div><span className="project-type">{t.projectTypeFariTurs}</span><h3>FariTurs</h3><p>{t.experienceFaritursRole}</p></div></div><div className="experience-copy"><p>{t.experienceFaritursDescription}</p><ul>{t.experienceFaritursItems.map(item => <li key={item}>{item}</li>)}</ul><div className="project-links"><a href="https://fariturs.pages.dev" target="_blank" rel="noreferrer">{t.website} <Arrow /></a></div></div></article>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-grid"><div data-reveal><p className="kicker">{t.contactKicker}</p><h2>{t.contactTitle}</h2><p>{t.contactDescription}</p>          <div className="contact-links"><a href="https://linkedin.com/in/alejandro-cuevas" target="_blank" rel="noreferrer">in <span>LinkedIn</span></a><a href="https://github.com/alejcuevas97" target="_blank" rel="noreferrer">⌘ <span>GitHub</span></a><a href="mailto:alejcuevas97@gmail.com">@ <span>Email</span></a></div><a className="button secondary" href="/Alejandro-Cuevas-CV.pdf" download="Alejandro-Cuevas-CV.pdf">{t.cv} <span>↓</span></a></div><div className="contact-cta" data-reveal><h2>{t.ctaTitle}</h2><p>{t.ctaDescription}</p><div className="availability"><span/> {t.availability}</div><a className="email-link" href="mailto:alejcuevas97@gmail.com">{t.contact} <Arrow /></a></div></div>
        </section>
      </main>

      <footer data-reveal><a className="brand" href="#home"><span className="brand-mark">AC</span><span>Alejandro Cuevas González</span></a><p>{t.footerText}</p><span>© 2026</span></footer>
      </div>
    </>
  )
}

export default App
