import { Check, Crown } from 'lucide-react';
import { MONETIZATION_ENABLED } from '../../config';
import { TEMPLATES } from '../../data/templates';
import type { TemplateId } from '../../types/cv';

interface Props {
  value: TemplateId;
  onChange: (id: TemplateId) => void;
  isPro: boolean;
}

export default function TemplatePicker({ value, onChange, isPro }: Props) {
  return (
    <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Modèle de CV">
      {TEMPLATES.map((t) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(t.id)}
            className={`rounded-xl border p-3 text-left transition ${
              active ? 'border-accent bg-accent/10' : 'border-line bg-surface/60 hover:border-muted'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold">{t.name}</span>
              {t.premium && MONETIZATION_ENABLED ? (
                isPro ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-accent">
                    <Check size={10} />
                    PRO
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-electric/15 px-2 py-0.5 text-[10px] font-bold text-electric">
                    <Crown size={10} />
                    PRO
                  </span>
                )
              ) : (
                <span className="rounded-full bg-elevated px-2 py-0.5 text-[10px] font-bold text-muted">GRATUIT</span>
              )}
            </div>
            <p className="mt-1 text-xs text-muted">{t.description}</p>
          </button>
        );
      })}
    </div>
  );
}
