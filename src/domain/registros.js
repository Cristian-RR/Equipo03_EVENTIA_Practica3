// Reglas de participación sin dependencias de React (fáciles de probar)
export const ESTADOS = ['Todos', 'Próximo', 'Cancelado', 'Finalizado'];

export const puedeCancelar = (estado) => estado === 'Próximo';

// RF-024 y RN-007: cancelar libera un lugar; solo aplica a registros Próximos
export function cancelarRegistro(eventos, registros, id) {
  if (!puedeCancelar(registros[id])) {
    return { ok: false, eventos, registros, mensaje: 'Solo se pueden cancelar registros próximos.' };
  }
  return {
    ok: true,
    eventos: eventos.map((e) => (e.id === id ? { ...e, inscritos: Math.max(0, e.inscritos - 1) } : e)),
    registros: { ...registros, [id]: 'Cancelado' },
    mensaje: 'Tu registro fue cancelado y el cupo quedó liberado',
  };
}

// RF-016: seguimiento de la participación del estudiante
export function contarPorEstado(items) {
  const cuenta = { Todos: items.length, Próximo: 0, Cancelado: 0, Finalizado: 0 };
  items.forEach((i) => { if (i.estado in cuenta) cuenta[i.estado] += 1; });
  return cuenta;
}

export const filtrarRegistros = (items, estado) =>
  estado === 'Todos' ? items : items.filter((i) => i.estado === estado);
