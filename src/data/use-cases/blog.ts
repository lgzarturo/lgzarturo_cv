import type { UseCaseCatalog } from './types';

export const blogUseCases: UseCaseCatalog = {
  project: 'Blog técnico',
  slug: 'blog',
  cases: [
    {
      id: 'UC-BL-01',
      actor: 'Lector',
      goal: 'Descubrir y leer artículos por categoría',
      flow: 'Entra a arthurolg.com → filtra por categoría → abre el artículo.',
      outcome: 'Contenido técnico consumible en español.',
      source: 'https://www.arthurolg.com/',
      sourceLabel: 'Blog arthurolg.com',
    },
    {
      id: 'UC-BL-02',
      actor: 'Lector',
      goal: 'Consumir guías sobre Java, Spring Boot, arquitectura e IA',
      flow: 'Navega artículos recientes → profundiza en tutoriales y reflexiones de ingeniería.',
      outcome: 'Aprendizaje práctico alineado al posicionamiento backend del autor.',
      source: 'https://www.arthurolg.com/',
      sourceLabel: 'Meta / artículos recientes',
    },
    {
      id: 'UC-BL-03',
      actor: 'Lector',
      goal: 'Encontrar y seguir el curso gamificado desde el blog',
      flow: 'Ve el CTA del curso Spring Boot → salta a la experiencia gamificada o al repo.',
      outcome: 'Puente blog → curso → práctica.',
      source: 'https://www.arthurolg.com/',
      sourceLabel: 'Promoción del curso en el blog',
    },
    {
      id: 'UC-BL-04',
      actor: 'Lector',
      goal: 'Contactar al autor',
      flow: 'Abre /contact → envía mensaje.',
      outcome: 'Canal de contacto público.',
      source: 'https://www.arthurolg.com/contact',
      sourceLabel: 'Página de contacto',
    },
    {
      id: 'UC-BL-05',
      actor: 'Autor',
      goal: 'Publicar y gestionar posts vía el repo de contenido',
      flow: 'Escribe en Markdown en arthurolg-blog-posts → publica al sitio Astro del blog.',
      outcome: 'Flujo editorial basado en contenido versionado.',
      source: 'https://github.com/lgzarturo/arthurolg-blog-posts',
      sourceLabel: 'Repo arthurolg-blog-posts',
    },
  ],
};
