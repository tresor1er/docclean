import { ClipboardList, Cloud, Crown, FileText, LogIn, Moon, Sun } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { usePro } from '../context/ProContext';
import { MONETIZATION_ENABLED } from '../config';

interface Props {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  userEmail: string | null;
  accountEnabled: boolean;
  onOpenAccount: () => void;
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-elevated text-fg' : 'text-muted hover:text-fg'
  }`;

export default function Navbar({ theme, onToggleTheme, userEmail, accountEnabled, onOpenAccount }: Props) {
  const { isPro, openModal } = usePro();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-2 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-electric to-accent text-onaccent">
            <FileText size={17} />
          </span>
          <span>
            Doc<span className="text-accent">Clean</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1" aria-label="Navigation principale">
          <NavLink to="/cv" className={linkClass}>
            <FileText size={16} />
            <span className="hidden sm:inline">Éditeur de CV</span>
            <span className="sm:hidden">CV</span>
          </NavLink>
          <NavLink to="/rapport" className={linkClass}>
            <ClipboardList size={16} />
            <span className="hidden sm:inline">Rapport de stage</span>
            <span className="sm:hidden">Rapport</span>
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          {accountEnabled && (
            <button
              type="button"
              onClick={onOpenAccount}
              aria-label={userEmail ? 'Ouvrir mon compte et la synchronisation' : 'Créer un compte ou se connecter'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs font-semibold text-muted transition hover:bg-elevated hover:text-fg"
            >
              {userEmail ? <Cloud size={14} /> : <LogIn size={14} />}
              <span className="hidden sm:inline">{userEmail ? 'Mon compte' : 'Connexion'}</span>
            </button>
          )}
          {MONETIZATION_ENABLED && (
            <button
              type="button"
              onClick={() => openModal('generic')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                isPro
                  ? 'border-accent/40 bg-accent/10 text-accent'
                  : 'border-electric/40 bg-electric/10 text-electric hover:bg-electric/20'
              }`}
            >
              <Crown size={14} />
              {isPro ? 'Pro' : 'Passer Pro'}
            </button>
          )}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
            className="rounded-lg p-2 text-muted transition hover:bg-elevated hover:text-fg"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
