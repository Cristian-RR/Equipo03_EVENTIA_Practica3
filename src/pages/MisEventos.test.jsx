import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MisEventos from './MisEventos.jsx';

const eventos = [{ id: 1, titulo: 'Congreso de Innovación', categoria: 'Tecnología', fecha: '24 OCT', hora: '10:00', sede: 'Auditorio FCC', cupoTotal: 100, inscritos: 56 }];

const montar = (onCancelar = vi.fn()) => {
  render(<MisEventos eventos={eventos} registros={{ 1: 'Próximo' }} flash={null} onCerrarFlash={() => {}} onCancelar={onCancelar} onRegresar={() => {}} />);
  return onCancelar;
};

describe('confirmación antes de cancelar (RF-015)', () => {
  it('CP-01 aceptación: pedir cancelar abre el diálogo y NO cancela hasta confirmar', async () => {
    const onCancelar = montar();
    await userEvent.click(screen.getByRole('button', { name: /cancelar registro/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(onCancelar).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: /sí, cancelar/i }));
    expect(onCancelar).toHaveBeenCalledWith(1);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('CP-06 negativo: "Conservar mi registro" cierra el diálogo sin cancelar', async () => {
    const onCancelar = montar();
    await userEvent.click(screen.getByRole('button', { name: /cancelar registro/i }));
    await userEvent.click(screen.getByRole('button', { name: /conservar/i }));
    expect(onCancelar).not.toHaveBeenCalled();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('CP-07 aceptación: el filtro por estado muestra solo los registros de ese estado', async () => {
    render(<MisEventos eventos={eventos} registros={{ 1: 'Próximo' }} flash={null} onCerrarFlash={() => {}} onCancelar={() => {}} onRegresar={() => {}} />);
    await userEvent.click(screen.getByRole('button', { name: /cancelado/i }));
    expect(screen.queryByText('Congreso de Innovación')).not.toBeInTheDocument();
    expect(screen.getByText(/no hay registros/i)).toBeInTheDocument();
  });
});

describe('interacción y estados de MisEventos (RF-015, RF-016, RF-024, RN-007)', () => {
  it('CP-10 integración: presionar Escape cierra ConfirmDialog sin cancelar', async () => {
    const onCancelar = montar();
    await userEvent.click(screen.getByRole('button', { name: /cancelar registro/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(onCancelar).not.toHaveBeenCalled();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('CP-11 integración: muestra mensaje vacío cuando no hay registros', () => {
    render(
      <MisEventos
        eventos={eventos}
        registros={{}}
        flash={null}
        onCerrarFlash={() => {}}
        onCancelar={() => {}}
        onRegresar={() => {}}
      />
    );
    expect(screen.getByText(/aún no tienes registros/i)).toBeInTheDocument();
  });

  it('CP-18 regresión: solo muestra botón cancelar en registros Próximo', () => {
    const variosEventos = [
      ...eventos,
      { id: 2, titulo: 'Taller de IA', categoria: 'Taller', fecha: '28 OCT', hora: '12:00', sede: 'Lab 1', cupoTotal: 40, inscritos: 20 },
      { id: 3, titulo: 'Charla de Cierre', categoria: 'Charla', fecha: '01 SEP', hora: '09:00', sede: 'Auditorio', cupoTotal: 80, inscritos: 80 },
    ];
    render(
      <MisEventos
        eventos={variosEventos}
        registros={{ 1: 'Próximo', 2: 'Cancelado', 3: 'Finalizado' }}
        flash={null}
        onCerrarFlash={() => {}}
        onCancelar={() => {}}
        onRegresar={() => {}}
      />
    );
    expect(screen.getAllByRole('button', { name: /cancelar registro/i })).toHaveLength(1);
  });

  it('CP-25 aceptación: permite cerrar el mensaje flash con el botón ✕', async () => {
    const onCerrarFlash = vi.fn();
    render(
      <MisEventos
        eventos={eventos}
        registros={{ 1: 'Próximo' }}
        flash="Tu registro fue cancelado y el cupo quedó liberado"
        onCerrarFlash={onCerrarFlash}
        onCancelar={() => {}}
        onRegresar={() => {}}
      />
    );
    await userEvent.click(screen.getByRole('button', { name: /cerrar/i }));
    expect(onCerrarFlash).toHaveBeenCalledTimes(1);
  });
});