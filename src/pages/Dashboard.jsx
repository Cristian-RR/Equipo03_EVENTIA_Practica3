import { useState } from 'react';
import { USUARIOS } from '../data/events.js';

const ESPACIOS_DISPONIBLES = 5;

export default function Dashboard({ eventos, onVolver }) {
  const [filtro, setFiltro] = useState('Todos');
  const usuario = USUARIOS.organizador;

  const activos = eventos.filter((e) => e.estado === 'Publicado' && !e.finalizado).length;
  const registrados = eventos.reduce((s, e) => s + e.inscritos, 0);
  const filas = eventos.filter((e) => filtro === 'Todos' || e.estado === filtro);

  return (
    <div className="dash">
      <aside className="sidebar">
        <div className="brand light"><span className="logo">▦</span> EVENTIA</div>
        <small className="side-title">ORGANIZACIÓN</small>
        <button className="side-item on">▦ Dashboard</button>
        <div className="side-user"><strong>{usuario.nombre}</strong><small>{usuario.rol}</small></div>
      </aside>
      <section className="dash-main">
        <div className="dash-top"><span className="avatar">👤</span></div>
        <div className="dash-content">
          <button className="link" onClick={onVolver}>← Volver al inicio</button>
          <small className="eyebrow">CENTRO DE CONTROL</small>
          <h1>Hola, Carlos</h1>
          <p className="muted">Este es el resumen de tus eventos hoy.</p>
          <div className="stats">
            <div className="card stat"><span className="ico">📅</span><b>{activos}</b><small>Eventos Activos</small></div>
            <div className="card stat"><span className="ico">👥</span><b>{registrados}</b><small>Estudiantes Registrados</small></div>
            <div className="card stat"><span className="ico">🏛</span><b>{ESPACIOS_DISPONIBLES}</b><small>Espacios Disponibles</small></div>
          </div>
          <div className="card table-card">
            <div className="table-head">
              <div><h3>Eventos recientes</h3><small className="muted">Gestiona tus publicaciones activas</small></div>
              <label className="filter">Estado:{' '}
                <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
                  <option>Todos</option><option>Publicado</option><option>Borrador</option>
                </select>
              </label>
            </div>
            <table>
              <thead><tr><th>NOMBRE DEL EVENTO</th><th>FECHA</th><th>SEDE</th><th>CUPO</th><th>ESTADO</th></tr></thead>
              <tbody>
                {filas.map((e) => (
                  <tr key={e.id}>
                    <td><b>{e.titulo}</b></td><td>{e.fecha}</td><td>{e.sede}</td>
                    <td>{e.inscritos} / {e.cupoTotal}</td>
                    <td className={e.estado === 'Publicado' ? 'ok-text' : 'draft-text'}>{e.estado}</td>
                  </tr>
                ))}
                {filas.length === 0 && <tr><td colSpan="5" className="muted">No hay eventos con ese estado.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
