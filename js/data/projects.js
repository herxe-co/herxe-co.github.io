// Para agregar un proyecto basta con añadir un objeto a esta lista: ningún componente cambia.
//
// Campos:
//   id        identificador único
//   title     nombre del proyecto (texto, o { es, en } si cambia según el idioma)
//   kind      tipo de proyecto { es, en }
//   category  filtro al que pertenece: 'web' | 'mobile' | 'systems' (etiquetas en projects.filters)
//   tags      claves de projects.tags en los archivos de idioma
//   summary   qué es y qué problema resuelve { es, en }
//   role      tu aporte { es, en }
//   stack     tecnologías (texto igual en ambos idiomas)
//   emblem    emblema de js/ui/emblems.js y tone su color: 'mint' | 'amber' | 'sky' | 'ink'
//   device    marco de la vista previa sin captura: 'phone' | 'browser' | 'terminal'
//   image     imagen de la tarjeta, 1200 × 750 px (null = se muestra el marco con el nombre)
//   heroImage imagen para el fondo animado de la portada, si debe ser otra distinta de image
//   links     { repo, demo, video } (null = no se muestra el botón; video = reel o video del proyecto)

export const projects = Object.freeze([
  {
    id: 'vivap',
    title: 'Vivap',
    kind: { es: 'Sistema web para tienda', en: 'Web system for a store' },
    category: 'systems',
    tags: ['client', 'delivered', 'solo'],
    summary: {
      es: 'Web privada para la tienda Vivap: inventario, ventas, reportes y tarjetas de fidelidad, sincronizados al instante entre los celulares de todo el equipo.',
      en: 'Private web system for the Vivap store: inventory, sales, reports and loyalty cards, synced instantly across the whole team’s phones.',
    },
    role: {
      es: 'Diseño, desarrollo y puesta en marcha en su propio dominio, con acceso privado, manual de uso y acompañamiento después de la entrega. En uso diario desde diciembre de 2026.',
      en: 'Design, development and launch on the store’s own domain, with private access, a user guide and support after delivery. In daily use since December 2026.',
    },
    stack: ['React', 'Supabase', 'JavaScript'],
    emblem: 'box',
    tone: 'ink',
    device: 'phone',
    image: 'assets/projects/vivap.webp',
    links: { repo: null, demo: null, video: 'https://www.instagram.com/reel/DgyVmXbvyHV/' },
  },
  {
    id: 'andreusmc',
    title: 'AndreusMC',
    kind: { es: 'Sitio web para creador de contenido', en: 'Website for a content creator' },
    category: 'web',
    tags: ['client', 'delivered', 'solo'],
    summary: {
      es: 'Web oficial de AndreusMC, creador de contenido de Minecraft de Puerto Rico: portada animada, redes, últimos videos, eventos y descargas, más las páginas de su serie Sin Armadura y de su app Krea.',
      en: 'Official website of AndreusMC, a Minecraft content creator from Puerto Rico: animated hero, socials, latest videos, events and downloads, plus pages for his Sin Armadura series and his Krea app.',
    },
    role: {
      es: 'Diseño a la medida en rojo y negro, con estilo Minecraft pero profesional, y desarrollo completo. Los videos y los episodios se actualizan solos desde YouTube, y la página de Krea muestra sola la última versión cada vez que publica en GitHub.',
      en: 'Custom red-and-black design, Minecraft-styled yet professional, and full development. Videos and episodes update on their own from YouTube, and the Krea page shows the latest version every time he publishes on GitHub.',
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'Cloudflare Pages'],
    emblem: 'rocket',
    tone: 'ink',
    device: 'browser',
    image: 'assets/projects/andreusmc.webp',
    links: { repo: null, demo: 'https://andreusmc.pages.dev', video: null },
  },
  {
    id: 'web-herxe',
    title: { es: 'Sitio web de HERXE', en: 'HERXE website' },
    kind: { es: 'Sitio web corporativo', en: 'Company website' },
    category: 'web',
    tags: ['personal', 'solo'],
    summary: {
      es: 'Este mismo sitio: presenta los servicios de HERXE, los proyectos y la forma de trabajo, con cotización directa por WhatsApp, en español e inglés y con modo claro y oscuro.',
      en: 'This very site: it presents HERXE’s services, projects and way of working, with direct quotes over WhatsApp, in Spanish and English, with light and dark modes.',
    },
    role: {
      es: 'Identidad visual, diseño y desarrollo desde cero, sin plantillas: código propio, rápido, accesible y que funciona sin conexión.',
      en: 'Visual identity, design and development from scratch, no templates: our own fast, accessible code that also works offline.',
    },
    stack: ['HTML', 'CSS', 'JavaScript'],
    emblem: 'code',
    tone: 'sky',
    device: 'browser',
    image: 'assets/projects/web-herxe.webp',
    heroImage: 'assets/hero/herxe-planes.webp', // la captura de la tarjeta repite el título de la portada
    links: { repo: null, demo: null, video: null },
  },
]);
