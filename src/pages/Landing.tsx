import { ArrowRight, Check, Download, ScanSearch, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import PayButton from '../components/PayButton';
import { FREE_PLAN, MONETIZATION_ENABLED, PLANS } from '../config';
import { useAuth } from '../context/AuthContext';
import { TEMPLATES } from '../data/templates';

const BENEFITS = [
  {
    icon: Zap,
    title: '100 % gratuit pour démarrer',
    text: 'Crée ton CV et exporte-le sans compte ni carte bancaire. Tes documents restent sur cet appareil.',
  },
  {
    icon: ScanSearch,
    title: 'Compatible ATS',
    text: 'Structure simple, titres standards et vrai texte dans le PDF : les logiciels de tri des recruteurs lisent tout.',
  },
  {
    icon: Download,
    title: 'Export PDF instantané',
    text: 'Un fichier A4 propre généré en quelques secondes, directement sur ton appareil, sans serveur.',
  },
];

const TEMPLATE_PREVIEWS: Record<string, string> = {
  'minimal-ats': 'bg-white',
  'modern-tech': 'bg-white',
  'classic-academic': 'bg-white',
  chronologique: 'bg-white',
  'etudiant-creatif': 'bg-white',
};

/** Mini-schéma décoratif de chaque modèle. */
function MiniTemplate({ id }: { id: string }) {
  const bar = (w: string, dark = false) => (
    <div className={`h-1.5 rounded-full ${dark ? 'bg-slate-700' : 'bg-slate-300'}`} style={{ width: w }} />
  );

  return (
    <div className={`aspect-[210/297] w-full overflow-hidden rounded-md shadow-lg ${TEMPLATE_PREVIEWS[id]}`} aria-hidden="true">
      {id === 'chronologique' ? (
        <div className="space-y-2 p-3">
          <div className="h-2.5 w-2/3 rounded-full bg-slate-800" />
          <div className="h-1 w-1/2 rounded-full bg-slate-400" />
          <div className="h-px bg-slate-300" />
          {[0, 1, 2].map((item) => (
            <div key={item} className="grid grid-cols-[22%_1fr] gap-2 pt-1">
              <div className="h-1.5 rounded-full bg-emerald-600" />
              <div className="space-y-1.5 border-l-2 border-emerald-200 pl-2">
                {bar('90%', true)}
                {bar('100%')}
                {bar('76%')}
              </div>
            </div>
          ))}
        </div>
      ) : id === 'etudiant-creatif' ? (
        <div className="space-y-2 p-3">
          <div className="rounded-sm bg-emerald-700 p-2">
            <div className="h-2 w-2/3 rounded-full bg-white" />
            <div className="mt-1 h-1 w-1/2 rounded-full bg-emerald-200" />
          </div>
          <div className="h-1.5 w-1/4 rounded-full bg-slate-800" />
          {bar('100%')}
          {bar('82%')}
          <div className="h-1.5 w-1/3 rounded-full bg-emerald-700" />
          <div className="flex gap-1">
            <div className="h-2 w-1/4 rounded-full bg-emerald-200" />
            <div className="h-2 w-1/3 rounded-full bg-emerald-200" />
            <div className="h-2 w-1/4 rounded-full bg-emerald-200" />
          </div>
          <div className="h-1.5 w-1/4 rounded-full bg-slate-800" />
          {bar('100%')}
          {bar('78%')}
        </div>
      ) : id === 'modern-tech' ? (
        <div className="flex h-full">
          <div className="w-1/3 space-y-2 bg-slate-900 p-2">
            <div className="h-1.5 w-2/3 rounded-full bg-emerald-400" />
            {bar('90%')}
            {bar('70%')}
            <div className="h-1.5 w-1/2 rounded-full bg-emerald-400" />
            {bar('80%')}
            {bar('60%')}
          </div>
          <div className="flex-1 space-y-2 p-2.5">
            <div className="h-2.5 w-3/4 rounded-full bg-slate-800" />
            <div className="h-1.5 w-1/2 rounded-full bg-emerald-600" />
            <div className="pt-2" />
            {bar('100%')}
            {bar('90%')}
            {bar('95%')}
            <div className="pt-1" />
            {bar('100%')}
            {bar('80%')}
          </div>
        </div>
      ) : id === 'classic-academic' ? (
        <div className="space-y-2 p-3">
          <div className="mx-auto h-2.5 w-1/2 rounded-full bg-slate-800" />
          <div className="mx-auto h-1 w-1/3 rounded-full bg-slate-400" />
          <div className="h-0.5 bg-slate-800" />
          <div className="pt-1" />
          <div className="h-1.5 w-1/4 rounded-full bg-slate-800" />
          {bar('100%')}
          {bar('92%')}
          <div className="pt-1" />
          <div className="h-1.5 w-1/4 rounded-full bg-slate-800" />
          {bar('100%')}
          {bar('85%')}
        </div>
      ) : (
        <div className="space-y-2 p-3">
          <div className="h-2.5 w-2/3 rounded-full bg-slate-800" />
          <div className="h-1 w-1/2 rounded-full bg-slate-400" />
          <div className="h-px bg-slate-300" />
          <div className="pt-1" />
          <div className="h-1.5 w-1/4 rounded-full bg-slate-700" />
          {bar('100%')}
          {bar('94%')}
          <div className="pt-1" />
          <div className="h-1.5 w-1/4 rounded-full bg-slate-700" />
          {bar('100%')}
          {bar('78%')}
          {bar('88%')}
        </div>
      )}
    </div>
  );
}

export default function Landing() {
  const { configured } = useAuth();
  const features = configured ? [...FREE_PLAN.features, 'Synchronisation cloud facultative'] : FREE_PLAN.features;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="hero-glow absolute inset-0" aria-hidden="true" />
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 pb-20 pt-16 text-center sm:px-6 sm:pt-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
            <ShieldCheck size={14} />
            {configured
              ? 'Sans compte pour commencer · Synchronisation cloud facultative'
              : 'Sans compte · Documents enregistrés sur cet appareil'}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
            Un CV propre et <span className="text-gradient">compatible ATS</span> en quelques clics
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-muted sm:text-lg">
            DocClean aide les étudiants, jeunes diplômés et freelances francophones à créer un CV net, à exporter un PDF
            A4 instantané et à structurer leur rapport de stage.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/cv" className="btn-primary !px-6 !py-3 text-base">
              Créer mon CV maintenant
              <ArrowRight size={18} />
            </Link>
            <a href="#modeles" className="btn-ghost !px-6 !py-3 text-base">
              Voir les modèles
            </a>
          </div>
        </div>
      </section>

      {/* Pourquoi DocClean */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" id="pourquoi">
        <h2 className="text-center text-2xl font-bold sm:text-3xl">Pourquoi DocClean ?</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric/15 text-electric">
                <Icon size={20} />
              </span>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modèles */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6" id="modeles">
        <h2 className="text-center text-2xl font-bold sm:text-3xl">
          {TEMPLATES.length} modèles, un seul clic pour changer
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted">
          L’aperçu se met à jour pendant que tu écris. Change de modèle sans rien ressaisir.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {TEMPLATES.map((t) => (
            <Link
              key={t.id}
              to={`/cv?template=${t.id}`}
              className="card group p-4 transition hover:border-accent"
            >
              <div className="mx-auto max-w-[180px]">
                <MiniTemplate id={t.id} />
              </div>
              <div className="mt-4 flex items-center justify-between gap-2">
                <h3 className="font-semibold">{t.name}</h3>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    MONETIZATION_ENABLED && t.premium ? 'bg-electric/15 text-electric' : 'bg-elevated text-muted'
                  }`}
                >
                  {MONETIZATION_ENABLED && t.premium ? 'PRO' : 'GRATUIT'}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">{t.description}</p>
              <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                Essayer ce modèle
                <ArrowRight size={13} className="transition group-hover:translate-x-0.5" />
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Tarifs */}
      <section className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6" id="tarifs">
        <h2 className="text-center text-2xl font-bold sm:text-3xl">
          {MONETIZATION_ENABLED ? 'Des tarifs simples' : 'Toutes les fonctionnalités sont gratuites'}
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted">
          {MONETIZATION_ENABLED
            ? 'Commence gratuitement. Paie une seule fois si tu veux retirer le filigrane et débloquer tous les modèles.'
            : configured
              ? 'Crée ton CV, exporte tes PDF et synchronise tes documents sans abonnement ni paiement.'
              : 'Crée ton CV et exporte tes PDF sans abonnement ni paiement. Tes documents restent sur cet appareil.'}
        </p>

        <div className={`mx-auto mt-8 grid gap-4 ${MONETIZATION_ENABLED ? 'lg:grid-cols-3' : 'max-w-md'}`}>
          <div className="card flex flex-col p-6">
            <h3 className="font-semibold">{FREE_PLAN.name}</h3>
            <p className="mt-3 text-3xl font-extrabold">{FREE_PLAN.price}</p>
            <p className="text-xs text-muted">{FREE_PLAN.period}</p>
            <p className="mt-3 text-sm text-muted">{FREE_PLAN.tagline}</p>
            <ul className="mt-4 flex-1 space-y-2 text-sm">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                  {f}
                </li>
              ))}
            </ul>
            <Link to="/cv" className="btn-ghost mt-6 w-full">
              Commencer gratuitement
            </Link>
          </div>

          {MONETIZATION_ENABLED && PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`card relative flex flex-col p-6 ${plan.highlight ? 'border-accent shadow-glow' : ''}`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-0.5 text-[11px] font-bold text-onaccent">
                  Le plus complet
                </span>
              )}
              <h3 className="font-semibold">{plan.name}</h3>
              <p className="mt-3 text-3xl font-extrabold">{plan.price}</p>
              <p className="text-xs text-muted">{plan.period}</p>
              <p className="mt-3 text-sm text-muted">{plan.tagline}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <PayButton plan={plan} className={plan.highlight ? 'btn-primary w-full' : 'btn-ghost w-full'} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
        <div className="card p-8 text-center">
          <h2 className="text-2xl font-bold">Prêt à décrocher ton prochain stage ?</h2>
          <p className="mt-2 text-sm text-muted">Ton CV peut être prêt avant la fin de ton café.</p>
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/cv" className="btn-primary">
              Créer mon CV maintenant
            </Link>
            <Link to="/rapport" className="btn-ghost">
              Planifier mon rapport de stage
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
