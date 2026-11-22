import { useState } from 'react';
import Cover from '../components/Cover.jsx';

const TABS = ['Información', 'Oradores', 'Ubicación'];

export default function Detalle({ evento, estadoRegistro, onInscribir, onRegresar }) {
  const [tab, setTab] = useState('Información');
  const [aviso, setAviso] = useState(null);

  const cupo = evento.cupoTotal - evento.inscritos;
  const inscrito = estadoRegistro === 'Próximo';

  const inscribir = () => setAviso(onInscribir(evento.id)); // si es válido, App navega a Mis eventos

  let etiqueta = 'Inscribirme al evento';
  if (evento.finalizado) etiqueta = 'Evento finalizado';
  else if (inscrito) etiqueta = 'Ya estás inscrito';
  else if (cupo <= 0) etiqueta = 'Cupo agotado';
  const deshabilitado = evento.finalizado || inscrito || cupo <= 0;

  return (
    <main className="container detail">
      <button className="link" onClick={onRegresar}>← Regresar</button>
      <div className="detail-grid">
        <div>
          <Cover categoria={evento.categoria} height={180} large />
          <small className="eyebrow">{evento.categoria.toUpperCase()}{evento.destacado ? ' · EVENTO DESTACADO' : ''}</small>
          <h1>{evento.titulo}</h1>
          <div className="tabs">
            {TABS.map((t) => <button key={t} className={t === tab ? 'tab on' : 'tab'} onClick={() => setTab(t)}>{t}</button>)}
          </div>
          {tab === 'Información' && (<><p>{evento.descripcion}</p><h3>Lo que encontrarás</h3><p className="muted">{evento.incluye}</p></>)}
          {tab === 'Oradores' && <ul className="list">{evento.oradores.map((o) => <li key={o}>{o}</li>)}</ul>}
          {tab === 'Ubicación' && <p>📍 {evento.ubicacion}</p>}
        </div>
        <aside className="card side">
          <span className={cupo > 0 ? 'badge ok' : 'badge bad'}>Cupos disponibles: {cupo}/{evento.cupoTotal}</span>
          <div className="row"><span>📅</span><div><small>FECHA</small><strong>{evento.fechaLarga}</strong></div></div>
          <div className="row"><span>🕒</span><div><small>HORARIO</small><strong>{evento.horario}</strong></div></div>
          <div className="row"><span>📍</span><div><small>UBICACIÓN</small><strong>{evento.ubicacion}</strong></div></div>
          {aviso && !aviso.ok && <div className="alert bad" role="alert">{aviso.mensaje}</div>}
          {inscrito && <div className="alert ok">Ya cuentas con un registro activo para este evento.</div>}
          <button className="btn btn-primary block" disabled={deshabilitado} onClick={inscribir}>✉ {etiqueta}</button>
          <small className="muted tiny center">Registro gratuito con cupo limitado</small>
        </aside>
      </div>
    </main>
  );
}
