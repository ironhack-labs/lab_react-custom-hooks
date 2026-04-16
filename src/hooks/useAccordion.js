import { useState } from 'react';

// Hook pequeño y reutilizable para abrir y cerrar secciones.
export function useAccordion(initialState = false) {
  // Guarda si la sección está abierta o cerrada.
  const [isOpen, setIsOpen] = useState(initialState);

  // Cambia el estado actual al contrario.
  const toggle = () => setIsOpen((prev) => !prev);
  // Abre la sección.
  const open = () => setIsOpen(true);
  // Cierra la sección.
  const close = () => setIsOpen(false);

  // Devolvemos el estado y las acciones que lo controlan.
  return { isOpen, toggle, open, close };
}
