// Datos ficticios para EVENTIA (sin datos personales reales)
export const USUARIOS = {
  estudiante: { nombre: 'Ana Martínez', rol: 'Estudiante', iniciales: 'AM' },
  organizador: { nombre: 'Carlos Ramírez', rol: 'Organizador Institucional', iniciales: 'CR' },
};

export const CATEGORIAS = ['Todos', 'Cultura', 'Tecnología', 'Deportes', 'Académico'];

export const EVENTOS_INICIALES = [
  {
    id: 1, titulo: 'Congreso de Innovación y Tecnología', categoria: 'Tecnología',
    fecha: '24 OCT', fechaLarga: 'Jueves, 24 de octubre', hora: '10:00', horario: '10:00 — 14:30 h',
    sede: 'Auditorio FCC', ubicacion: 'Auditorio FCC, Ciudad Universitaria',
    cupoTotal: 100, inscritos: 55, estado: 'Publicado', finalizado: false, destacado: true,
    descripcion: 'Una jornada para explorar las tecnologías que están transformando nuestro entorno. Expertos, estudiantes y líderes de industria comparten ideas sobre inteligencia artificial, innovación abierta y emprendimiento.',
    incluye: 'Conferencias magistrales, talleres prácticos y espacios de networking diseñados para conectar talento universitario con oportunidades reales.',
    oradores: ['Dra. Laura Hernández · Inteligencia artificial', 'Mtro. Jorge Salazar · Innovación abierta', 'Ing. Mariana Ortega · Emprendimiento tecnológico'],
  },
  {
    id: 2, titulo: 'Festival Universitario de Jazz', categoria: 'Cultura',
    fecha: '28 OCT', fechaLarga: 'Lunes, 28 de octubre', hora: '17:30', horario: '17:30 — 21:00 h',
    sede: 'Explanada Central', ubicacion: 'Explanada Central, Ciudad Universitaria',
    cupoTotal: 300, inscritos: 180, estado: 'Publicado', finalizado: true, destacado: false,
    descripcion: 'Una tarde de música en vivo con ensambles de la comunidad universitaria y artistas invitados.',
    incluye: 'Presentaciones musicales, convivencia y actividades culturales al aire libre.',
    oradores: ['Ensamble Universitario de Jazz', 'Cuarteto Camino Real'],
  },
  {
    id: 3, titulo: 'Encuentro de Ciencias Aplicadas', categoria: 'Académico',
    fecha: '05 NOV', fechaLarga: 'Martes, 5 de noviembre', hora: '09:00', horario: '09:00 — 15:00 h',
    sede: 'Complejo Cultural', ubicacion: 'Complejo Cultural Universitario',
    cupoTotal: 80, inscritos: 40, estado: 'Publicado', finalizado: false, destacado: false,
    descripcion: 'Encuentro académico para presentar proyectos de investigación aplicada de distintas facultades.',
    incluye: 'Ponencias, carteles científicos y mesas de diálogo entre estudiantes y docentes.',
    oradores: ['Dr. Ricardo Medina · Ciencias de materiales', 'Dra. Elena Vargas · Biotecnología'],
  },
  {
    id: 4, titulo: 'Torneo Interfacultades', categoria: 'Deportes',
    fecha: '09 NOV', fechaLarga: 'Sábado, 9 de noviembre', hora: '16:00', horario: '16:00 — 20:00 h',
    sede: 'Cancha Central', ubicacion: 'Cancha Central, Ciudad Universitaria',
    cupoTotal: 120, inscritos: 120, estado: 'Publicado', finalizado: false, destacado: false,
    descripcion: 'Competencia deportiva amistosa entre facultades para fomentar la convivencia universitaria.',
    incluye: 'Partidos de fútbol y voleibol, hidratación y premiación simbólica.',
    oradores: ['Coordinación de Actividades Deportivas'],
  },
  {
    id: 5, titulo: 'Taller de Robótica', categoria: 'Tecnología',
    fecha: '12 NOV', fechaLarga: 'Martes, 12 de noviembre', hora: '11:00', horario: '11:00 — 14:00 h',
    sede: 'Lab. 3', ubicacion: 'Laboratorio 3, Facultad de Ciencias de la Computación',
    cupoTotal: 30, inscritos: 24, estado: 'Borrador', finalizado: false, destacado: false,
    descripcion: 'Taller introductorio de robótica con prácticas guiadas.', incluye: 'Material de laboratorio incluido.',
    oradores: ['Ing. Pablo Reyes'],
  },
];

// Registros iniciales de Ana Martínez: { idEvento: estado }
export const REGISTROS_INICIALES = { 2: 'Finalizado' };
