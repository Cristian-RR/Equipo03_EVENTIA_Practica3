import { describe, it, expect } from 'vitest';
import { cancelarRegistro, contarPorEstado, filtrarRegistros } from './registros.js';

const eventos = () => [
  { id: 1, titulo: 'Congreso', cupoTotal: 100, inscritos: 56 },
  { id: 2, titulo: 'Festival', cupoTotal: 300, inscritos: 180 },
];

describe('cancelarRegistro (RF-024, RN-007)', () => {
  it('CP-02 aceptación: cancelar un registro Próximo lo marca Cancelado y libera un cupo', () => {
    const r = cancelarRegistro(eventos(), { 1: 'Próximo' }, 1);
    expect(r.ok).toBe(true);
    expect(r.registros[1]).toBe('Cancelado');
    expect(r.eventos.find((e) => e.id === 1).inscritos).toBe(55);
  });

  it('CP-03 negativo: un registro Finalizado o Cancelado no se puede cancelar y nada cambia', () => {
    const ev = eventos();
    const a = cancelarRegistro(ev, { 2: 'Finalizado' }, 2);
    const b = cancelarRegistro(ev, { 1: 'Cancelado' }, 1);
    expect(a.ok).toBe(false);
    expect(b.ok).toBe(false);
    expect(a.eventos).toEqual(ev);
    expect(b.registros).toEqual({ 1: 'Cancelado' });
  });

  it('CP-04 frontera: inscritos nunca baja de 0', () => {
    const r = cancelarRegistro([{ id: 1, cupoTotal: 10, inscritos: 0 }], { 1: 'Próximo' }, 1);
    expect(r.eventos[0].inscritos).toBe(0);
  });

  it('CP-05 regresión: no modifica los otros eventos ni registros', () => {
    const r = cancelarRegistro(eventos(), { 1: 'Próximo', 2: 'Finalizado' }, 1);
    expect(r.eventos.find((e) => e.id === 2).inscritos).toBe(180);
    expect(r.registros[2]).toBe('Finalizado');
  });

  it('CP-08 frontera: id inexistente en registros devuelve ok: false sin modificar estado', () => {
    const ev = eventos();
    const reg = { 1: 'Próximo' };
    const r = cancelarRegistro(ev, reg, 999);
    expect(r.ok).toBe(false);
    expect(r.eventos).toEqual(ev);
    expect(r.registros).toEqual(reg);
  });

});

describe('seguimiento de participación (RF-016)', () => {
  const items = [
    { estado: 'Próximo' }, { estado: 'Próximo' }, { estado: 'Cancelado' }, { estado: 'Finalizado' },
  ];
  it('cuenta registros por estado, incluido el total', () => {
    expect(contarPorEstado(items)).toEqual({ Todos: 4, Próximo: 2, Cancelado: 1, Finalizado: 1 });
  });
  it('filtra por estado y "Todos" devuelve todo', () => {
    expect(filtrarRegistros(items, 'Próximo')).toHaveLength(2);
    expect(filtrarRegistros(items, 'Todos')).toHaveLength(4);
  });

  it('CP-09 frontera: lista vacía devuelve ceros en todos los estados', () => {
    expect(contarPorEstado([])).toEqual({ Todos: 0, Próximo: 0, Cancelado: 0, Finalizado: 0 });
  });
});
