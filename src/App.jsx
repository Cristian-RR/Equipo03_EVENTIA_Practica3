import { useState } from 'react';
import { EVENTOS_INICIALES, REGISTROS_INICIALES, USUARIOS } from './data/events.js';
import Header from './components/Header.jsx';
import Login from './pages/Login.jsx';
import Cartelera from './pages/Cartelera.jsx';
import Detalle from './pages/Detalle.jsx';
import MisEventos from './pages/MisEventos.jsx';
import Dashboard from './pages/Dashboard.jsx';
import { cancelarRegistro } from './domain/registros.js';

export default function App() {
  const [pantalla, setPantalla] = useState('login');
  const [eventos, setEventos] = useState(EVENTOS_INICIALES);
  const [registros, setRegistros] = useState(REGISTROS_INICIALES);
  const [eventoId, setEventoId] = useState(null);
  const [flash, setFlash] = useState(null);

  const ir = (p) => { setFlash(null); setPantalla(p); };
  const entrar = (rol) => setPantalla(rol === 'estudiante' ? 'cartelera' : 'dashboard');
  const verEvento = (id) => { setEventoId(id); setPantalla('detalle'); };

  const ajustarInscritos = (id, delta) =>
    setEventos((lista) => lista.map((e) => (e.id === id ? { ...e, inscritos: e.inscritos + delta } : e)));

  // Funcionalidad 2: inscripción con validación de cupo y duplicados
  const inscribir = (id) => {
    const ev = eventos.find((e) => e.id === id);
    if (ev.finalizado) return { ok: false, mensaje: 'Este evento ya finalizó.' };
    if (registros[id] === 'Próximo') return { ok: false, mensaje: 'Ya estás inscrito en este evento.' };
    if (ev.cupoTotal - ev.inscritos <= 0) return { ok: false, mensaje: 'No hay cupo disponible para este evento.' };
    ajustarInscritos(id, 1);
    setRegistros((r) => ({ ...r, [id]: 'Próximo' }));
    setFlash('Te has inscrito correctamente al evento');
    setPantalla('mis-eventos');
    return { ok: true };
  };

  // Funcionalidad 3: cancelación y liberación de cupo (la regla vive en src/domain/registros.js)
  const cancelar = (id) => {
    const r = cancelarRegistro(eventos, registros, id);
    if (!r.ok) return;
    setEventos(r.eventos);
    setRegistros(r.registros);
    setFlash(r.mensaje);
  };

  if (pantalla === 'login') return <Login onEntrar={entrar} />;
  if (pantalla === 'dashboard') return <Dashboard eventos={eventos} onVolver={() => ir('login')} />;

  const evento = eventos.find((e) => e.id === eventoId);
  return (
    <>
      <Header pantalla={pantalla} ir={ir} usuario={USUARIOS.estudiante} />
      {pantalla === 'cartelera' && <Cartelera eventos={eventos} onVer={verEvento} onRegresar={() => ir('login')} />}
      {pantalla === 'detalle' && evento && (
        <Detalle key={evento.id} evento={evento} estadoRegistro={registros[evento.id]} onInscribir={inscribir} onRegresar={() => ir('cartelera')} />
      )}
      {pantalla === 'mis-eventos' && (
        <MisEventos eventos={eventos} registros={registros} flash={flash} onCerrarFlash={() => setFlash(null)} onCancelar={cancelar} onRegresar={() => ir('cartelera')} />
      )}
    </>
  );
}
