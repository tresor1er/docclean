import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Footer() {
  const { configured } = useAuth();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-muted sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} DocClean.{' '}
          {configured ? 'Données locales ou synchronisées selon ton choix.' : 'Données enregistrées sur cet appareil.'}
        </p>
        <nav className="flex gap-4" aria-label="Pied de page">
          <Link to="/cv" className="hover:text-fg">
            Éditeur de CV
          </Link>
          <Link to="/rapport" className="hover:text-fg">
            Rapport de stage
          </Link>
          <a href="/#tarifs" className="hover:text-fg">
            Tarifs
          </a>
        </nav>
      </div>
    </footer>
  );
}
