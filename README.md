# dromcor.github.io — Portfolio Técnico

Portfolio profesional de **Diego Romero Corredera**, enfocado en **Ingeniería de Software, IA y Datos**.

Construido con arquitectura **Dual Mode** (interfaz editorial limpia + Command Palette `Ctrl + K` + Terminal interactiva con simulación de gradiente descendente) y **Casos de Estudio de Ingeniería** en Español e Inglés.

## Stack y Arquitectura

- **Framework:** [Astro 5](https://astro.build/) (SSG, 0 KB JS en secciones estáticas)
- **Tipado y Contenido:** TypeScript estricto + Astro Content Collections en MDX con validación Zod
- **Estilos:** Tailwind CSS v4 + fuentes self-hosted (`Inter`, `Space Grotesk`, `JetBrains Mono`)
- **Islas interactivas:** React 19 (Command Palette, Terminal interactiva, Formulario de contacto)
- **Optimización de imágenes:** Sharp + `<Picture>` emitiendo formatos modernos **AVIF** y **WebP** responsivos (retrato reducido un **96,9%**, de 2,38 MB a ~74 KB origen y <40 KB servidos)
- **Testing & Calidad:** Vitest + `astro check` + verificación automática de rutas y presupuesto de imágenes (`<= 150 KB`)
- **CI/CD:** GitHub Actions (`.github/workflows/ci-cd.yml`) con despliegue automático a GitHub Pages

## Desarrollo Local

```bash
npm install
npm run dev
```

### Validación completa (igual que el pipeline de CI)

```bash
npm run verify
```

Ejecuta en orden:
1. `npm run check` (`astro check` + verificación estricta de tipos)
2. `npm run test` (tests unitarios con Vitest)
3. `npm run build` (generación de sitio estático + optimización AVIF/WebP + sitemap)
4. `npm run verify:assets` (verifica que existan todas las rutas bilingües y que ninguna imagen supere los 150 KB)

## Checklist rápida antes de publicar

1. **Datos personales:** Edita [src/data/profile.ts](src/data/profile.ts) para actualizar:
   - `email` (actualmente placeholder `diego.romero@example.com`)
   - `socials.linkedin` (tu URL exacta de LinkedIn)
   - `formspreeEndpoint` (opcional: crea un formulario gratuito en Formspree y añade el endpoint como variable `PUBLIC_FORMSPREE_ENDPOINT` en GitHub Actions; si se deja vacío, usa `mailto:` automáticamente).
2. **Activar despliegue por GitHub Actions:** En GitHub ve a **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**. A partir de ahí, cada `push` a `main` pasará el CI y publicará automáticamente en `https://dromcor.github.io`.
3. **Añadir nuevos proyectos / TFG:** Crea un par de archivos `.mdx` en `src/content/projects/es/` y `src/content/projects/en/` con el mismo `slugKey`. Astro los validará con Zod y los añadirá automáticamente a la portada, la Command Palette, la terminal, el CV imprimible y el sitemap.
