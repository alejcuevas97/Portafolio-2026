# Alejandro Cuevas — Portafolio profesional

Portafolio personal de Alejandro Cuevas González, Software Engineer con enfoque backend. El sitio presenta su posicionamiento profesional, stack tecnológico, perfil, proyectos, experiencia, certificados y vías de contacto.

Sitio publicado: https://alejandrocuevas.dev

## Stack

- React 19
- TypeScript
- Vite 8
- CSS responsivo
- Oxlint
- Generación de SEO mediante script personalizado

## Contenido y secciones

- **Inicio:** presentación profesional y fotografía ambiental.
- **Perfil:** trayectoria, enfoque técnico y principios de ingeniería.
- **Ingeniería:** tecnologías utilizadas y responsabilidades principales.
- **Proyectos:** caso destacado de PATINPAY y proyecto secundario FariTurs.
- **Experiencia:** proyectos propios y su alcance técnico.
- **Certificados:** formación técnica verificable mediante enlaces PDF.
- **Contacto:** LinkedIn, GitHub, correo electrónico y descarga de CV.

El sitio incluye navegación responsive, selector ES/EN, enlaces activos por sección, modo oscuro único, animaciones discretas, soporte de movimiento reducido y diseño adaptable para desktop, tablet y móvil.

## Desarrollo local

Requisitos recomendados:

- Node.js 22
- npm

```sh
npm ci
npm run dev
```

Vite iniciará el entorno de desarrollo local.

## Validación

```sh
npm run lint
npm run build
npm run preview
```

El build ejecuta TypeScript, genera la distribución de Vite y crea automáticamente `sitemap.xml` y `robots.txt` mediante `scripts/generate-seo.mjs`.

## Publicación en Cloudflare Pages

Configuración recomendada:

- Comando de build: `npm run build`
- Directorio de salida: `dist`
- Directorio raíz: `/`
- Versión de Node.js: `22.16.0`
- Variable de entorno opcional `SITE_URL`: URL HTTPS pública final

Si no se define `SITE_URL`, el script utiliza `https://alejandrocuevas.dev`.

El archivo `public/_headers` configura cabeceras de seguridad y caché para assets estáticos.

## Estructura principal

```text
src/
├── App.tsx                 # Contenido, navegación y secciones
├── App.css                 # Sistema visual y responsive
├── index.css               # Tokens globales y estilos base
├── components/
│   └── BackendScrollStory.tsx
public/
├── images/                 # Fotografía y assets públicos
├── certificates/           # Certificados PDF
scripts/
└── generate-seo.mjs        # Sitemap y robots.txt
```

## Filosofía de contenido

El portafolio presenta únicamente experiencia y tecnologías verificables. PATINPAY se destaca como proyecto completo construido desde cero hasta producción. FariTurs se diferencia como proyecto web frontend. No se presentan tecnologías superficiales o proyectos como microservicios independientes cuando no corresponde a su arquitectura real.
