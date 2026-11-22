import { useState } from 'react';
import EventCard from '../components/EventCard.jsx';
import { CATEGORIAS } from '../data/events.js';

export default function Cartelera({ eventos, onVer, onRegresar }) {
  const [texto, setTexto] = useState('');
  const [categoria, setCategoria] = useState('Todos');

  const q = texto.trim().toLowerCase();
  const visibles = eventos
    .filter((e) => e.estado === 'Publicado')
    .filter((e) => categoria === 'Todos' || e.categoria === categoria)
    .filter((e) => !q || e.titulo.toLowerCase().includes(q) || e.sede.toLowerCase().includes(q));

  return (
    <>
      <div className="container"><button className="link" onClick={onRegresar}>← Regresar</button></div>
      <section className="hero">
        <div className="container">
          <small className="gold">CARTELERA UNIVERSITARIA</small>
          <h1>Descubre los próximos eventos en tu campus</h1>
          <div className="search">
            <input placeholder="Busca por evento o sede" value={texto} onChange={(e) => setTexto(e.target.value)} />
            <button className="btn btn-primary" onClick={() => setTexto(texto.trim())}>Buscar</button>
          </div>
        </div>
      </section>
      <main className="container">
        <div className="pills">
          {CATEGORIAS.map((c) => (
            <button key={c} className={c === categoria ? 'pill on' : 'pill'} onClick={() => setCategoria(c)}>{c}</button>
          ))}
        </div>
        {visibles.length === 0 ? (
          <div className="empty">
            <h3>No encontramos eventos</h3>
            <p>Prueba con otro texto o selecciona una categoría distinta.</p>
            <button className="btn btn-outline" onClick={() => { setTexto(''); setCategoria('Todos'); }}>Limpiar filtros</button>
          </div>
        ) : (
          <div className="grid">{visibles.map((e) => <EventCard key={e.id} evento={e} onVer={onVer} />)}</div>
        )}
      </main>
    </>
  );
}
