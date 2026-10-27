// Datos centrales del portfolio. Edita aquí nombre, contacto, enlaces y textos de las secciones.

export const site = {
  name: 'Eduardo Daza Villanueva',
  initials: 'EDV',
  email: 'eduardodazavillanueva@gmail.com',
  mailSubject: 'Hola Eduardo, te escribo desde tu portfolio',
  github: 'https://github.com/EduardoDazaVillanueva',

  // PENDIENTE: pega aquí la URL de tu perfil de LinkedIn.
  // Mientras esté vacío, el enlace no se muestra en ningún sitio.
  linkedin: '',

  // PENDIENTE: dominio definitivo, p. ej. 'https://tudominio.com'.
  // Mientras esté vacío no se genera la etiqueta canonical.
  siteUrl: '',

  // PENDIENTE: imagen para compartir en redes (ruta dentro de /public, p. ej. '/og-image.png', 1200x630).
  // Mientras esté vacío no se incluyen las etiquetas og:image / twitter:image.
  ogImage: '',

  title: 'Eduardo Daza Villanueva — Desarrollador web creativo',
  description:
    'Portfolio de Eduardo Daza Villanueva, desarrollador web creativo. Código, diseño e interacción para crear experiencias digitales cuidadas, rápidas y con personalidad.',

  // Indicador de disponibilidad de la barra de navegación. Pon show: false para ocultarlo.
  availability: {
    show: true,
    label: 'Disponible para nuevas oportunidades',
  },
};

export const nav = [
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Contacto', href: '#contacto' },
];

export const interests = [
  {
    title: 'Desarrollo frontend',
    note: 'Interfaces construidas con JavaScript, Astro y Tailwind CSS.',
  },
  {
    title: 'Diseño y desarrollo web',
    note: 'Me interesa que el diseño y el código se piensen a la vez.',
  },
  {
    title: 'Experiencias interactivas',
    note: 'Presentes en Alfa Romeo 4C y en Starwdle.',
  },
  {
    title: 'Animación web',
    note: 'GSAP y narrativa basada en scroll en Alfa Romeo 4C.',
  },
  {
    title: 'Optimización y rendimiento',
    note: 'Me interesan las webs ligeras, estáticas y rápidas.',
  },
];

export const stack = [
  {
    title: 'Desarrollo web',
    items: ['JavaScript', 'Astro', 'Tailwind CSS'],
    note: '',
  },
  {
    title: 'Experiencias interactivas',
    items: ['Three.js', 'WebGL', 'GSAP'],
    note: 'Utilizadas en el proyecto 01 · Alfa Romeo 4C.',
  },
];
