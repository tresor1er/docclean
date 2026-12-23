import { useEffect, useState, type FormEvent } from 'react';
import { Check, Crown, KeyRound, X } from 'lucide-react';
import { PLANS } from '../config';
import { usePro, type ProReason } from '../context/ProContext';
import PayButton from './PayButton';

const COPY: Record<ProReason, { title: string; text: string }> = {
  watermark: {
    title: 'Ton PDF est prêt !',
    text: 'Il contient un petit filigrane « Généré avec DocClean ». Passe au Pass Pro pour le retirer et débloquer les modèles premium.',
  },
  template: {
    title: 'Ce modèle est réservé au Pass Pro',
    text: 'Les modèles « Moderne Tech » et « Classique Académique » sont premium. Débloque-les pour exporter sans filigrane.',
  },
  generic: {
    title: 'Passe à DocClean Pro',
    text: 'Retire le filigrane, débloque les modèles premium et exporte autant de PDF que tu veux.',
  },
};

export default function ProModal() {
  const { isPro, modalOpen, reason, closeModal, activate, deactivate } = usePro();
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    setCode('');
    setError(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [modalOpen, closeModal]);

  if (!modalOpen) return null;

  const copy = COPY[reason];

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(!activate(code));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pro-modal-title"
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-2xl"
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label="Fermer"
          className="absolute right-3 top-3 rounded-lg p-2 text-muted transition hover:bg-elevated hover:text-fg"
        >
          <X size={18} />
        </button>

        {isPro ? (
          <div className="py-4 text-center">
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
              <Check size={26} />
            </span>
            <h2 id="pro-modal-title" className="text-xl font-bold">
              Pass Pro activé
            </h2>
            <p className="mt-2 text-sm text-muted">
              Tes PDF sont maintenant sans filigrane et tous les modèles sont débloqués sur cet appareil.
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <button type="button" className="btn-primary" onClick={closeModal}>
                Continuer
              </button>
              <button type="button" className="btn-ghost" onClick={deactivate}>
                Désactiver sur cet appareil
              </button>
            </div>
          </div>
        ) : (
          <>
            <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-electric/15 text-electric">
              <Crown size={22} />
            </span>
            <h2 id="pro-modal-title" className="text-xl font-bold">
              {copy.title}
            </h2>
            <p className="mt-2 text-sm text-muted">{copy.text}</p>

            <ul className="mt-4 space-y-2 text-sm">
              {['PDF sans filigrane', 'Modèles Moderne Tech et Classique Académique', 'Exports illimités'].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check size={16} className="shrink-0 text-accent" />
                    {item}
                  </li>
                ),
              )}
            </ul>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-xl border p-3 ${plan.highlight ? 'border-accent bg-accent/5' : 'border-line'}`}
                >
                  <p className="text-sm font-semibold">{plan.name}</p>
                  <p className="text-lg font-bold">{plan.price}</p>
                  <p className="mb-3 text-xs text-muted">{plan.period}</p>
                  <PayButton plan={plan} className={plan.highlight ? 'btn-primary w-full' : 'btn-ghost w-full'} />
                </div>
              ))}
            </div>

            <form onSubmit={onSubmit} className="mt-5 border-t border-line pt-4">
              <label htmlFor="pro-code" className="label">
                Tu as déjà un code d’activation ?
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <KeyRound size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    id="pro-code"
                    className="input pl-9"
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value);
                      setError(false);
                    }}
                    placeholder="Ton code"
                    autoComplete="off"
                  />
                </div>
                <button type="submit" className="btn-ghost" disabled={!code.trim()}>
                  Activer
                </button>
              </div>
              {error && (
                <p role="alert" className="mt-2 text-xs text-red-400">
                  Code invalide. Vérifie-le et réessaie.
                </p>
              )}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
