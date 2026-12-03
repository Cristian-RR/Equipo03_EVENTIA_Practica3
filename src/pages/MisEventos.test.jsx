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
