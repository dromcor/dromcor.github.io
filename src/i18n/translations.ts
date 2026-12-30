export type Lang = 'es' | 'en';

export const UI = {
  es: {
    meta: {
      title: 'Diego Romero Corredera — Ingeniería de Software, IA y Datos',
      description:
        'Portfolio técnico de Diego Romero Corredera. Ingeniero Informático especializado en desarrollo de software, sistemas de información, inteligencia artificial y datos.',
    },
    nav: {
      about: 'Sobre mí',
      projects: 'Casos de estudio',
      stack: 'Stack',
      education: 'Formación',
      contact: 'Contacto',
      cv: 'CV',
      terminal: 'Terminal',
      cmdHint: 'Comandos',
    },
    hero: {
      status: 'Disponible para prácticas / junior en Software Engineering, IA y Datos',
      greeting: 'Diego Romero Corredera',
      headline: 'Construyo sistemas de software sólidos e inteligencia artificial desde los fundamentos.',
      subheadline:
        'Graduado en Ingeniería Informática en Sistemas de Información (UPO). Combino ingeniería backend, modelado de datos y algoritmos de ML implementados desde cero con un foco obsesivo en arquitectura y rendimiento.',
      primaryCta: 'Explorar casos de estudio',
      secondaryCta: 'Abrir terminal interactiva',
      cvCta: 'Ver CV imprimible',
      dualModeHint: 'Pulsa Ctrl + K para la paleta de comandos o ` para la terminal',
      focusTags: ['Software Engineering', 'IA & Machine Learning', 'Sistemas de Información'],
    },
    about: {
      eyebrow: '01 / PERFIL TÉCNICO',
      title: 'Ingeniería orientada a sistemas, datos y claridad arquitectónica',
      p1: 'Me apasiona entender cómo funcionan los sistemas por debajo de la abstracción: desde implementar descenso de gradiente y gestión manual de memoria en C, hasta diseñar módulos ERP en Python sobre Odoo o plataformas transaccionales con Java y Hibernate.',
      p2: 'Creo en el software mantenible, medible y bien probado. Este portfolio aplica esa misma filosofía: arquitectura estática ultra-rápida con islas interactivas en Astro, tipado estricto en TypeScript, imágenes optimizadas y despliegue continuo validado con GitHub Actions.',
      highlights: [
        { label: 'Especialidad', value: 'Sistemas de Información + IA' },
        { label: 'Ubicación', value: 'Sevilla, España (Remoto / Híbrido)' },
        { label: 'Idiomas', value: 'Español Nativo · Inglés B2' },
        { label: 'Enfoque', value: 'Código limpio, rendimiento y datos' },
      ],
    },
    projects: {
      eyebrow: '02 / CASOS DE ESTUDIO DE INGENIERÍA',
      title: 'Proyectos analizados en profundidad',
      subtitle:
        'Cada proyecto incluye problema, arquitectura del sistema, decisiones técnicas, código anotado y aprendizajes reales.',
      readCaseStudy: 'Leer caso de estudio',
      viewRepo: 'Código en GitHub',
      allProjects: 'Volver a todos los casos de estudio',
      backHome: 'Volver al inicio',
      tableOfContents: 'En este caso de estudio',
      architectureTitle: 'Arquitectura del sistema',
      techStack: 'Tecnologías clave',
      role: 'Rol',
      year: 'Año',
      category: 'Dominio',
      nextProject: 'Siguiente caso de estudio',
      prevProject: 'Caso anterior',
    },
    stack: {
      eyebrow: '03 / STACK TECNOLÓGICO',
      title: 'Herramientas organizadas por dominio',
      subtitle:
        'Sin barras de porcentaje arbitrarias: tecnologías aplicadas en proyectos reales de ingeniería, sistemas de datos y automatización.',
      categories: {
        'ai-data': {
          title: 'IA, Algoritmia & Datos',
          desc: 'Modelado matemático, optimización numérica y diseño relacional.',
        },
        'backend-systems': {
          title: 'Backend & Sistemas Empresariales',
          desc: 'Lógica de negocio, ORMs, ERP modular y arquitecturas MVC.',
        },
        'frontend-web': {
          title: 'Frontend & Web Moderna',
          desc: 'Interfaces rápidas, accesibles, tipadas y orientadas a producto.',
        },
        'engineering-ops': {
          title: 'Ingeniería, CI/CD & Calidad',
          desc: 'Automatización de pipelines, testing y buenas prácticas.',
        },
      },
    },
    education: {
      eyebrow: '04 / FORMACIÓN & CREDENCIALES',
      title: 'Base académica e idiomas',
      languagesTitle: 'Idiomas',
      engineeringPracticesTitle: 'Estándares aplicados en este portfolio',
      engineeringPractices: [
        'Astro 5 + TypeScript estricto + Tailwind CSS v4 (0 KB JS en secciones estáticas)',
        'Optimización de imágenes a AVIF/WebP y presupuesto de assets verificado en CI',
        'Pipeline CI/CD en GitHub Actions (typecheck + tests Vitest + build + deploy)',
        'Modo Dual accesible: interfaz editorial + Command Palette (Ctrl+K) + Terminal',
      ],
    },
    contact: {
      eyebrow: '05 / CONTACTO',
      title: '¿Hablamos sobre un proyecto o una oportunidad?',
      subtitle:
        'Estoy abierto a roles Junior / Graduate en Ingeniería de Software, Backend, Datos e IA. Escríbeme directamente o copia mi correo en un clic.',
      copyEmail: 'Copiar email',
      copied: '¡Email copiado!',
      nameLabel: 'Nombre',
      namePlaceholder: 'Tu nombre o empresa',
      emailLabel: 'Email',
      emailPlaceholder: 'tu@email.com',
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Cuéntame sobre el equipo, el reto técnico o la posición...',
      submit: 'Enviar mensaje',
      sending: 'Enviando...',
      successMsg: 'Mensaje enviado correctamente. ¡Gracias por contactar, responderé pronto!',
      mailtoFallbackMsg: 'Se ha abierto tu cliente de correo con el mensaje preparado.',
      errorMsg: 'No se pudo enviar el mensaje. Puedes escribirme directamente por correo.',
      validationError: 'Por favor, completa todos los campos con un email válido.',
    },
    commandPalette: {
      placeholder: 'Escribe un comando o busca un caso de estudio...',
      noResults: 'Sin resultados para tu búsqueda.',
      groups: {
        navigation: 'Navegación',
        projects: 'Casos de estudio',
        actions: 'Acciones rápidas',
      },
      actions: {
        openTerminal: 'Abrir terminal interactiva',
        toggleTheme: 'Cambiar tema (Claro / Oscuro)',
        switchLang: 'Switch to English (EN)',
        copyEmail: 'Copiar dirección de correo',
        openCv: 'Abrir CV imprimible',
        openGithub: 'Ir a perfil de GitHub',
      },
      footerHint: '↑↓ navegar · Enter seleccionar · Esc cerrar',
    },
    terminal: {
      title: 'dromcor@portfolio:~',
      welcome:
        'Bienvenido a la terminal interactiva de Diego Romero. Escribe "help" para ver comandos o "demo gradient" para simular descenso de gradiente.',
      placeholder: 'Escribe un comando (ej. help, projects, demo gradient)...',
      hint: 'Tab autocompleta · ↑↓ historial · Esc cierra',
    },
    cv: {
      title: 'Currículum Vitae',
      printBtn: 'Descargar / Imprimir PDF',
      backPortfolio: 'Volver al portfolio',
      summaryTitle: 'Perfil Profesional',
      projectsTitle: 'Proyectos de Ingeniería Destacados',
      stackTitle: 'Competencias Técnicas',
      educationTitle: 'Formación Académica',
      languagesTitle: 'Idiomas',
    },
    footer: {
      builtWith: 'Construido con Astro, TypeScript, Tailwind CSS y CI/CD en GitHub Actions.',
      rights: 'Todos los derechos reservados.',
    },
  },
  en: {
    meta: {
      title: 'Diego Romero Corredera — Software Engineering, AI & Data',
      description:
        'Technical portfolio of Diego Romero Corredera. Computer Engineer focused on software engineering, information systems, artificial intelligence, and data.',
    },
    nav: {
      about: 'About',
      projects: 'Case Studies',
      stack: 'Stack',
      education: 'Education',
      contact: 'Contact',
      cv: 'Resume',
      terminal: 'Terminal',
      cmdHint: 'Commands',
    },
    hero: {
      status: 'Open to Junior / Graduate roles in Software Engineering, AI & Data',
      greeting: 'Diego Romero Corredera',
      headline: 'Building resilient software systems and artificial intelligence from first principles.',
      subheadline:
        'Computer Engineering graduate in Information Systems (UPO). Combining backend engineering, data modeling, and from-scratch ML algorithms with an obsessive focus on architecture and performance.',
      primaryCta: 'Explore case studies',
      secondaryCta: 'Launch interactive terminal',
      cvCta: 'View printable resume',
      dualModeHint: 'Press Ctrl + K for Command Palette or ` for interactive terminal',
      focusTags: ['Software Engineering', 'AI & Machine Learning', 'Information Systems'],
    },
    about: {
      eyebrow: '01 / ENGINEERING PROFILE',
      title: 'Engineering driven by systems thinking, data, and architectural clarity',
      p1: 'I enjoy understanding how systems work beneath the abstraction layer: from implementing gradient descent and manual memory management in C, to designing modular Python ERP extensions in Odoo or transactional platforms in Java and Hibernate.',
      p2: 'I believe in maintainable, measurable, and well-tested software. This portfolio follows that exact philosophy: ultra-fast static architecture with interactive Astro islands, strict TypeScript, optimized assets, and continuous deployment verified via GitHub Actions.',
      highlights: [
        { label: 'Focus', value: 'Information Systems + AI & Data' },
        { label: 'Location', value: 'Seville, Spain (Remote / Hybrid)' },
        { label: 'Languages', value: 'Spanish Native · English B2' },
        { label: 'Mindset', value: 'Clean code, performance & data' },
      ],
    },
    projects: {
      eyebrow: '02 / ENGINEERING CASE STUDIES',
      title: 'Selected projects in depth',
      subtitle:
        'Each project breaks down the problem, system architecture, engineering trade-offs, annotated code, and real takeaways.',
      readCaseStudy: 'Read case study',
      viewRepo: 'View on GitHub',
      allProjects: 'Back to all case studies',
      backHome: 'Back to home',
      tableOfContents: 'In this case study',
      architectureTitle: 'System Architecture',
      techStack: 'Key Technologies',
      role: 'Role',
      year: 'Year',
      category: 'Domain',
      nextProject: 'Next case study',
      prevProject: 'Previous case study',
    },
    stack: {
      eyebrow: '03 / TECHNICAL STACK',
      title: 'Tools organized by engineering domain',
      subtitle:
        'No arbitrary skill progress bars: technologies applied across real software engineering, data systems, and automation projects.',
      categories: {
        'ai-data': {
          title: 'AI, Algorithms & Data',
          desc: 'Mathematical modeling, numerical optimization, and relational schema design.',
        },
        'backend-systems': {
          title: 'Backend & Enterprise Systems',
          desc: 'Business logic, ORMs, modular ERP architecture, and MVC backends.',
        },
        'frontend-web': {
          title: 'Frontend & Modern Web',
          desc: 'Fast, accessible, strongly-typed product interfaces.',
        },
        'engineering-ops': {
          title: 'Engineering, CI/CD & Quality',
          desc: 'Automated pipelines, testing, and maintainable workflows.',
        },
      },
    },
    education: {
      eyebrow: '04 / EDUCATION & CREDENTIALS',
      title: 'Academic foundation & languages',
      languagesTitle: 'Languages',
      engineeringPracticesTitle: 'Engineering standards behind this portfolio',
      engineeringPractices: [
        'Astro 5 + Strict TypeScript + Tailwind CSS v4 (0 KB JS on static sections)',
        'AVIF/WebP image optimization with CI-enforced asset size budgets',
        'GitHub Actions CI/CD pipeline (typecheck + Vitest unit tests + build + deploy)',
        'Accessible Dual Mode: editorial UI + Command Palette (Ctrl+K) + Terminal',
      ],
    },
    contact: {
      eyebrow: '05 / CONTACT',
      title: 'Interested in working together or hiring?',
      subtitle:
        'I am open to Junior / Graduate roles in Software Engineering, Backend, Data, and AI. Send a message below or copy my email in one click.',
      copyEmail: 'Copy email',
      copied: 'Email copied!',
      nameLabel: 'Name',
      namePlaceholder: 'Your name or company',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about the team, technical challenge, or opportunity...',
      submit: 'Send message',
      sending: 'Sending...',
      successMsg: 'Message sent successfully. Thanks for reaching out — I will reply soon!',
      mailtoFallbackMsg: 'Opened your mail client with the prepared message.',
      errorMsg: 'Could not send the message. Please reach out directly via email.',
      validationError: 'Please fill out all fields with a valid email address.',
    },
    commandPalette: {
      placeholder: 'Type a command or search a case study...',
      noResults: 'No matching results found.',
      groups: {
        navigation: 'Navigation',
        projects: 'Case Studies',
        actions: 'Quick Actions',
      },
      actions: {
        openTerminal: 'Launch interactive terminal',
        toggleTheme: 'Toggle theme (Light / Dark)',
        switchLang: 'Cambiar a Español (ES)',
        copyEmail: 'Copy email address',
        openCv: 'Open printable resume',
        openGithub: 'Open GitHub profile',
      },
      footerHint: '↑↓ navigate · Enter select · Esc close',
    },
    terminal: {
      title: 'dromcor@portfolio:~',
      welcome:
        'Welcome to Diego Romero interactive shell. Type "help" for available commands or "demo gradient" to run a live gradient descent simulation.',
      placeholder: 'Type a command (e.g. help, projects, demo gradient)...',
      hint: 'Tab autocomplete · ↑↓ history · Esc close',
    },
    cv: {
      title: 'Curriculum Vitae',
      printBtn: 'Download / Print PDF',
      backPortfolio: 'Back to portfolio',
      summaryTitle: 'Professional Summary',
      projectsTitle: 'Selected Engineering Projects',
      stackTitle: 'Technical Skills',
      educationTitle: 'Education',
      languagesTitle: 'Languages',
    },
    footer: {
      builtWith: 'Built with Astro, TypeScript, Tailwind CSS & GitHub Actions CI/CD.',
      rights: 'All rights reserved.',
    },
  },
} as const;

export function getTranslations(lang: Lang) {
  return UI[lang];
}

export function getLocalizedPath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') {
    return clean === '/' ? '/en/' : `/en${clean}`;
  }
  return clean;
}

export function getProjectUrl(lang: Lang, slugKey: string): string {
  return lang === 'en' ? `/en/projects/${slugKey}/` : `/proyectos/${slugKey}/`;
}
