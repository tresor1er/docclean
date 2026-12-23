import { useState } from 'react';
import type { PlanOffer } from '../config';

interface Props {
  plan: PlanOffer;
  className?: string;
}

/**
 * Bouton d'achat. Si un lien de paiement est configuré (VITE_PAYMENT_LINK_*), il ouvre la page de paiement.
 * Sinon, c'est un bouton factice qui affiche « bientôt disponible » : prêt à être branché.
 */
export default function PayButton({ plan, className = 'btn-primary w-full' }: Props) {
  const [soon, setSoon] = useState(false);

  if (plan.link) {
    return (
      <a href={plan.link} target="_blank" rel="noopener noreferrer" className={className}>
        Choisir {plan.name}
      </a>
    );
  }

  return (
    <div>
      <button type="button" className={className} onClick={() => setSoon(true)}>
        Choisir {plan.name}
      </button>
      {soon && (
        <p role="status" className="mt-2 text-center text-xs text-muted">
          Le paiement en ligne arrive très bientôt. Reviens vite !
        </p>
      )}
    </div>
  );
}
