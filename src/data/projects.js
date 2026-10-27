// Los cuatro proyectos del portfolio. Cambia aquí nombres, URLs, textos, tecnologías e imágenes.
//
// IMÁGENES: ahora mismo son marcadores provisionales (.svg). Para sustituirlos:
//   1. Guarda tu captura en public/images/projects/ (idealmente .webp o .avif).
//   2. Cambia image.src, y ajusta width/height y alt a la captura real.
//
// TECNOLOGÍAS: solo se muestran las que has confirmado. Si dejas el array vacío, no se muestra la lista.
// layout: 'cinematic' | 'editorial' | 'dynamic' | 'identity' (composición de la tarjeta).

export const projects = [
  {
    id: 'alfa-romeo-4c',
    number: '01',
    name: 'Alfa Romeo 4C',
    subtitle: 'Interactive 3D Experience',
    kind: 'Experiencia 3D',
    badge: 'Experiencia interactiva basada en scroll',
    url: 'https://alfaromeoweb.vercel.app/',
    description:
      'Experiencia web inmersiva que combina WebGL, Three.js y GSAP para presentar el Alfa Romeo 4C a través de una narrativa visual basada en scroll.',
    tech: ['Three.js', 'WebGL', 'GSAP', 'JavaScript'],
    image: {
      src: '/images/projects/alfa.png',
      alt: 'Vista previa provisional de Alfa Romeo 4C — Interactive 3D Experience',
      width: 2100,
      height: 900,
    },
    layout: 'cinematic',
  },
  {
    id: 'empieza-por-ti',
    number: '02',
    name: 'Empieza por ti',
    subtitle: '',
    kind: 'Web editorial',
    badge: '',
    url: 'https://empiezaporti.vercel.app/',
    description:
      'Web de presentación del libro «Empieza por ti». Una página con navegación por secciones que reúne el libro, un adelanto de capítulos, el índice, la información del autor y el apartado de compra.',
    // PENDIENTE: añade aquí las tecnologías de este proyecto cuando las confirmes.
    tech: [],
    image: {
      src: '/images/projects/empiezaporti.png',
      alt: 'Vista previa provisional de la web Empieza por ti',
      width: 1200,
      height: 1500,
    },
    layout: 'side',
  },
  {
    id: 'starwdle',
    number: '03',
    name: 'Starwdle',
    subtitle: '',
    kind: 'Juego web',
    badge: '',
    url: 'https://starwdle-20.vercel.app/',
    description:
      'Juego de adivinar personajes de Star Wars: eliges un personaje y un análisis de coincidencia te muestra cuánto te acercas a la solución. Una interfaz con aire de protocolo de identificación.',
    // PENDIENTE: añade aquí las tecnologías de este proyecto cuando las confirmes.
    tech: [],
    image: {
      src: '/images/projects/starwdle.png',
      alt: 'Vista previa provisional de Starwdle',
      width: 1600,
      height: 1000,
    },
    layout: 'dynamic',
  },
  {
    id: 'dazanvi',
    number: '04',
    name: 'Dazanvi',
    subtitle: '',
    kind: 'Web corporativa',
    badge: '',
    url: 'https://dazanvi.com/',
    description:
      'Web del estudio independiente de videojuegos Dazanvi: presenta el estudio, el equipo, el devlog y el primer juego en desarrollo, con enlaces a sus redes y registro a la newsletter. Desarrollada con Astro.',
    tech: ['Astro'],
    image: {
      src: '/images/projects/dazanvi.png',
      alt: 'Vista previa provisional de la web de Dazanvi',
      width: 1200,
      height: 1200,
    },
    layout: 'float',
  },
];
