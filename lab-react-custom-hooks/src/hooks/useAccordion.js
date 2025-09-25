import { useState, useCallback } from 'react';

export function useAccordion(initial = false) {
  const [isOpen, setIsOpen] = useState(initial);
  const toggle = useCallback(() => setIsOpen(p => !p), []);
  const open   = useCallback(() => setIsOpen(true), []);
  const close  = useCallback(() => setIsOpen(false), []);
  return { isOpen, toggle, open, close };
}
