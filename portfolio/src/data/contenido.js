// Todos los textos y enlaces del portafolio. Para actualizarlo, edita aquí.

export const perfil = {
  nombre: 'Elkin Guamán',
  rol: 'Desarrollador de software. Construyo aplicaciones web y las APIs que las hacen funcionar.',
  ubicacion: 'Quito, Ecuador',
  sobreMi: [
    'Soy Tecnólogo en Desarrollo de Software por la Pontificia Universidad Católica del Ecuador. Me especializo en desarrollo web y de APIs, y me gusta resolver problemas y aprender tecnologías nuevas.',
    'Fuera del código entreno artes marciales mixtas, juego videojuegos y escucho música.',
  ],
  correo: 'devisonguaman2005@gmail.com',
  cv: '/Hoja_de_vida_Elkin_Guaman.pdf',
}

export const redes = [
  { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/elkin-guam%C3%A1n-cede%C3%B1o-1795382a1/' },
  { nombre: 'GitHub', url: 'https://github.com/devisonguaman2005-collab' },
  { nombre: 'WhatsApp', url: 'https://wa.me/593991145486' },
  { nombre: 'Instagram', url: 'https://www.instagram.com/elkin.hub/' },
]

export const proyectos = [
  {
    titulo: 'Cami-Bordados',
    descripcion:
      'Sistema de gestión para la empresa Cami-Bordados: ventas, inventario, clientes y personal en un solo lugar.',
    detalle: 'Tesis, en equipo de tres',
    url: 'https://github.com/Esttven/Cami-Bordados',
  },
  {
    titulo: 'Esquiva al Dragón',
    descripcion:
      'Juego para dos jugadores que esquivan los ataques de un dragón en la misma arena, en una sola computadora o en red local (LAN).',
    detalle: 'Python y Pygame, en equipo de tres',
    url: 'https://github.com/devisonguaman2005-collab/ProyectoIntegradorUide',
  },
  {
    titulo: 'Portafolio web',
    descripcion:
      'Este mismo sitio. Carga rápido, se adapta a celular y computadora, y reúne mis proyectos y certificados.',
    detalle: 'React y Vite',
    url: 'https://github.com/devisonguaman2005-collab/Portfolio',
  },
  {
    titulo: 'Tareas y gastos compartidos',
    descripcion:
      'API REST para una app con la que roomies o parejas organizan sus tareas y gastos. El cliente móvil se hizo en Android Studio.',
    detalle: 'Django REST Framework',
    url: 'https://github.com/Elkin8/proyecto_integrador',
  },
  {
    titulo: 'Retos ambientales',
    descripcion: 'Web que promueve retos ambientales y da recompensas a los ganadores.',
    detalle: 'Proyecto integrador',
    url: 'https://github.com/Elkin8/ProyectoIntegrador',
  },
  {
    titulo: 'App móvil con Ionic',
    descripcion: 'Aplicación construida como examen de la materia de desarrollo móvil.',
    detalle: 'Ionic, React',
    url: 'https://github.com/Elkin8/examen',
  },
  {
    titulo: 'Ejercicios de desarrollo web',
    descripcion: 'Ejercicios resueltos en clase para practicar desarrollo web.',
    detalle: 'Práctica de clase',
    url: 'https://github.com/Elkin8/web-development-projects',
  },
  {
    titulo: 'Examen de CSS',
    descripcion: 'Examen corto de desarrollo web, centrado en maquetar con CSS.',
    detalle: 'Práctica de clase',
    url: 'https://github.com/Elkin8/Examen-primer-parcial',
  },
  {
    titulo: 'Sitio de práctica',
    descripcion: 'Sitio pequeño hecho en clase como ejercicio rápido.',
    detalle: 'Práctica de clase',
    url: 'https://github.com/Elkin8/web-development',
  },
]

export const tecnologias = [
  { area: 'Backend', lista: ['Node.js', 'Express', 'NestJS', 'Prisma', 'Python', 'Django', 'Flask'] },
  { area: 'Frontend', lista: ['JavaScript', 'TypeScript', 'React', 'Vite', 'Ionic', 'HTML', 'CSS', 'Bootstrap'] },
  { area: 'Bases de datos', lista: ['PostgreSQL', 'MySQL', 'SQLite', 'Oracle', 'MongoDB'] },
  { area: 'Herramientas', lista: ['Git', 'GitHub', 'Docker'] },
]

export const trayectoria = [
  {
    grupo: 'Experiencia',
    lista: [
      {
        fecha: 'Julio 2025 a la actualidad',
        titulo: 'Desarrollador de software independiente',
        lugar: 'Freelance',
        detalle:
          'Desarrollo sitios, aplicaciones web y sistemas de gestión a medida, desde el levantamiento de requerimientos hasta el despliegue. También automatizo procesos y reparo computadoras y otros dispositivos electrónicos.',
      },
      {
        fecha: 'Septiembre 2024 a febrero 2025',
        titulo: 'Pasantía en el área LTIC',
        lugar: 'Pontificia Universidad Católica del Ecuador',
        detalle:
          'Soporte técnico de software y hardware en todos los salones del área, con diagnóstico y resolución de incidencias.',
      },
      {
        fecha: 'Mayo a agosto 2024',
        titulo: 'Voluntariado en alfabetización digital',
        lugar: 'Pontificia Universidad Católica del Ecuador',
        detalle:
          'Diseñé y ejecuté un taller para actores productivos de la parroquia de Calderón.',
      },
    ],
  },
  {
    grupo: 'Formación',
    lista: [
      {
        fecha: 'Agosto 2026, en curso',
        titulo: 'Ingeniería en Sistemas de la Información',
        lugar: 'Universidad Internacional del Ecuador',
      },
      {
        fecha: 'Octubre 2023 a diciembre 2025',
        titulo: 'Tecnólogo Superior en Desarrollo de Software',
        lugar: 'Pontificia Universidad Católica del Ecuador',
      },
      {
        fecha: 'Junio a septiembre 2026',
        titulo: 'Técnico en Reparación de Dispositivos Electrónicos',
        lugar: 'IMEIT CAP',
      },
      {
        fecha: 'Septiembre 2020 a septiembre 2023',
        titulo: 'Bachiller General Unificado',
        lugar: 'Unidad Educativa “Manuela Cañizares”',
      },
    ],
  },
]
