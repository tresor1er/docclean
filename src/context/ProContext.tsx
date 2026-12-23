import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { MONETIZATION_ENABLED, PRO_CODES } from '../config';
import { useLocalStorage } from '../lib/storage';

export type ProReason = 'watermark' | 'template' | 'generic';

interface ProContextValue {
  isPro: boolean;
  modalOpen: boolean;
  reason: ProReason;
  openModal: (reason?: ProReason) => void;
  closeModal: () => void;
  /** Retourne true si le code est valide (et active le mode Pro sur cet appareil). */
  activate: (code: string) => boolean;
  deactivate: () => void;
}

const ProContext = createContext<ProContextValue | null>(null);

export function ProProvider({ children }: { children: ReactNode }) {
  const [storedIsPro, setIsPro] = useLocalStorage<boolean>('docclean:pro', false);
  const isPro = !MONETIZATION_ENABLED || storedIsPro;
  const [modalOpen, setModalOpen] = useState(false);
  const [reason, setReason] = useState<ProReason>('generic');

  const openModal = useCallback((r: ProReason = 'generic') => {
    setReason(r);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => setModalOpen(false), []);

  const activate = useCallback(
    (code: string) => {
      const ok = MONETIZATION_ENABLED && PRO_CODES.includes(code.trim().toUpperCase());
      if (ok) setIsPro(true);
      return ok;
    },
    [setIsPro],
  );

  const deactivate = useCallback(() => setIsPro(false), [setIsPro]);

  const value = useMemo<ProContextValue>(
    () => ({ isPro, modalOpen, reason, openModal, closeModal, activate, deactivate }),
    [isPro, modalOpen, reason, openModal, closeModal, activate, deactivate],
  );

  return <ProContext.Provider value={value}>{children}</ProContext.Provider>;
}

export function usePro(): ProContextValue {
  const ctx = useContext(ProContext);
  if (!ctx) throw new Error('usePro doit être utilisé dans <ProProvider>');
  return ctx;
}
