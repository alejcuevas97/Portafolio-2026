# Portafolio de Alejandro Cuevas

Sitio estático desarrollado con React, TypeScript y Vite, preparado para Cloudflare Pages.

## Publicación en Cloudflare Pages

Crea un proyecto de Pages conectado al repositorio con estos valores:

- Comando de build: `npm run build`
- Directorio de salida: `dist`
- Directorio raíz: `/`
- Versión de Node.js: `22.16.0` (fijada también en `.node-version`)
- Variable de entorno `SITE_URL`: origen HTTPS público final, por ejemplo `https://tu-dominio.com`

El build genera `sitemap.xml` y `robots.txt` con la URL configurada. Si no se define `SITE_URL`, utiliza `https://alejandrocuevas.dev`.

Cloudflare Pages toma `public/_headers` para aplicar cabeceras de seguridad y caché de un año a los assets con hash de Vite. No se requieren Pages Functions ni servidor.

## Validación local

```sh
npm ci
npm run build
npm run preview
```
