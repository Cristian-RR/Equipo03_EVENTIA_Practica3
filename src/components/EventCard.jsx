import Cover from './Cover.jsx';

export default function EventCard({ evento, onVer }) {
  return (
    <article className="card event-card">
      <Cover categoria={evento.categoria} height={90} />
      <div className="card-body">
        <span className="chip">{evento.categoria}</span>
        <h3>{evento.titulo}</h3>
        <p className="meta">📅 {evento.fecha} · {evento.hora}</p>
        <p className="meta">📍 {evento.sede}</p>
        <button className="btn btn-outline" onClick={() => onVer(evento.id)}>Ver detalles ›</button>
      </div>
    </article>
  );
}
