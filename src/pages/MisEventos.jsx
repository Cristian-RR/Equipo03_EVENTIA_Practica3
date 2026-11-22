import Cover from '../components/Cover.jsx';

export default function MisEventos({ eventos, registros, flash, onCerrarFlash, onCancelar, onRegresar }) {
  const items = Object.entries(registros)
    .map(([id, estado]) => ({ evento: eventos.find((e) => e.id === Number(id)), estado }))
    .filter((x) => x.evento);

  return (
    <main className="container narrow">
      <button className="link" onClick={onRegresar}>← Regresar</button>
      {flash && (
        <div className="alert ok flash" role="status">
          <span><b className="tick">✓</b> {flash}</span>
          <button className="x" onClick={onCerrarFlash} aria-label="Cerrar">✕</button>
        </div>
      )}
      <small className="eyebrow">TU ACTIVIDAD</small>
      <h1>Historial de Participación</h1>
      <p className="muted">Consulta y administra tus registros universitarios.</p>
      {items.length === 0 && <div className="empty"><h3>Aún no tienes registros</h3><p>Explora la cartelera e inscríbete a un evento.</p></div>}
      {items.map(({ evento, estado }) => (
        <article className="card history" key={evento.id}>
          <div className="thumb"><Cover categoria={evento.categoria} height={122} /></div>
          <div className="history-info">
            <span className={`chip st-${estado}`}>{estado}</span>
            <h3>{evento.titulo}</h3>
            <p className="meta">📅 {evento.fecha} · {evento.hora} · {evento.sede}</p>
          </div>
          {estado === 'Próximo' && <button className="btn btn-danger" onClick={() => onCancelar(evento.id)}>✕ Cancelar registro</button>}
        </article>
      ))}
    </main>
  );
}
