export default function Header({ pantalla, ir, usuario }) {
  return (
    <header className="topbar">
      <div className="brand" onClick={() => ir('cartelera')}>
        <span className="logo">▦</span> EVENTIA
      </div>
      <nav>
        <button className={pantalla === 'cartelera' || pantalla === 'detalle' ? 'active' : ''} onClick={() => ir('cartelera')}>Cartelera</button>
        <button className={pantalla === 'mis-eventos' ? 'active' : ''} onClick={() => ir('mis-eventos')}>Mis eventos</button>
      </nav>
      <div className="user">
        <span className="avatar">{usuario.iniciales}</span>
        <div><strong>{usuario.nombre}</strong><small>{usuario.rol}</small></div>
      </div>
    </header>
  );
}
