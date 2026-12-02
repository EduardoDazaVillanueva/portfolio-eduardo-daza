# Portfolio web · Eduardo Daza Villanueva

Mi portfolio personal como desarrollador web: una sola página con mis proyectos, mi stack y cómo contactar conmigo.

🔗 **Web:** https://portfolio-eduardo-daza.vercel.app
🎮 **Portfolio de videojuegos:** https://portfolio-videojuegos.vercel.app

<p align="center">
  <img src="public/images/projects/alfa.png" alt="Proyecto Alfa Romeo 4C" width="32%" />
  <img src="public/images/projects/starwdle.png" alt="Proyecto Starwdle" width="32%" />
  <img src="public/images/projects/dazanvi.png" alt="Web de Dazanvi" width="32%" />
</p>

## Proyectos que incluye

- **Alfa Romeo 4C:** experiencia web 3D interactiva con scroll (Three.js, WebGL, GSAP).
- **Empieza por ti:** web de presentación de un libro.
- **Starwdle:** juego web para adivinar personajes de Star Wars.
- **Dazanvi:** web corporativa de mi estudio de videojuegos, hecha con Astro.

## Tecnologías

- [Astro](https://astro.build) 5
- [Tailwind CSS](https://tailwindcss.com) 4
- [GSAP](https://gsap.com) para las animaciones
- Tipografías Bricolage Grotesque y Hanken Grotesk (Fontsource)
- Desplegado en [Vercel](https://vercel.com)

## Estructura

```
src/
├── components/   Secciones de la página (Hero, About, Projects, TechStack, Contact…)
├── data/         Proyectos y datos del sitio (projects.js, site.js)
├── layouts/      Layout base
├── scripts/      Animaciones con GSAP
└── styles/       Estilos globales
```

Para añadir un proyecto basta con editar `src/data/projects.js`.

## Ejecutarlo en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera la web estática en dist/
```

## Contacto

📫 eduardodazavillanueva@gmail.com · [LinkedIn](https://www.linkedin.com/in/eduardo-daza-villanueva-a71362283/) · [GitHub](https://github.com/EduardoDazaVillanueva)
