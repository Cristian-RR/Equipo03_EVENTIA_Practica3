export default function Login({ onEntrar }) {
  return (
    <div className="login">
      <section className="login-hero">
        <div className="brand light"><span className="logo">▦</span> EVENTIA</div>
        <div>
          <small className="gold">TU CAMPUS, MÁS CERCA</small>
          <h1>Conecta, participa y vive la universidad.</h1>
          <p>Descubre experiencias que complementan tu formación y hacen comunidad.</p>
        </div>
        <small>Benemérita Universidad Autónoma de Puebla</small>
      </section>
      <section className="login-panel">
        <div className="login-box">
          <div className="buap"><img src="/BUAP-Logo.svg"alt="Escudo BUAP" className="shield-logo"/><div><strong>BUAP</strong><br />Benemérita Universidad<br />Autónoma de Puebla</div></div>
          <small className="eyebrow">ACCESO INSTITUCIONAL</small>
          <h2>Bienvenido a EVENTIA</h2>
          <p className="muted">Selecciona tu tipo de acceso para continuar de forma segura a la plataforma de eventos universitarios.</p>
          <button className="btn btn-primary block" onClick={() => onEntrar('estudiante')}>👤 Iniciar sesión como estudiante (Ana Martínez)</button>
          <button className="btn btn-outline block" onClick={() => onEntrar('organizador')}>💼 Iniciar sesión como personal (Carlos Ramírez)</button>
          <small className="muted tiny">Acceso protegido mediante la identidad institucional BUAP. No solicitaremos tu contraseña en EVENTIA.</small>
        </div>
      </section>
    </div>
  );
}
