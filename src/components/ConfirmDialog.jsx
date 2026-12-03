import { useEffect } from 'react';

export default function ConfirmDialog({ titulo, mensaje, confirmar, conservar, onConfirmar, onConservar }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onConservar(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onConservar]);

  return (
    <div className="modal-fondo" onClick={onConservar}>
      <div className="modal card" role="dialog" aria-modal="true" aria-labelledby="dlg-titulo" onClick={(e) => e.stopPropagation()}>
        <h3 id="dlg-titulo">{titulo}</h3>
        <p className="muted">{mensaje}</p>
        <div className="modal-acciones">
          <button className="btn btn-outline" onClick={onConservar} autoFocus>{conservar}</button>
          <button className="btn btn-danger" onClick={onConfirmar}>{confirmar}</button>
        </div>
      </div>
    </div>
  );
}
