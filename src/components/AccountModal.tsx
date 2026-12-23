import { useEffect, useState, type FormEvent } from 'react';
import { Cloud, Loader2, LogIn, LogOut, RefreshCw, UserRound, X } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useAuth } from '../context/AuthContext';

interface Props {
  open: boolean;
  onClose: () => void;
}

type AuthMode = 'sign-in' | 'sign-up';

function syncMessage(status: string): string {
  switch (status) {
    case 'loading':
      return 'Chargement de tes données cloud…';
    case 'syncing':
      return 'Synchronisation en cours…';
    case 'synced':
      return 'Tes données sont synchronisées.';
    case 'error':
      return 'La synchronisation a échoué. Tes modifications restent disponibles sur cet appareil.';
    default:
      return 'Aucun compte connecté : les données restent sur cet appareil.';
  }
}

export default function AccountModal({ open, onClose }: Props) {
  const {
    authError,
    configured,
    configurationError,
    recoveryPending,
    sendPasswordReset,
    signIn,
    signOut,
    signUp,
    updatePassword,
    user,
  } = useAuth();
  const { retrySync, syncStatus, syncError } = useAppData();
  const [mode, setMode] = useState<AuthMode | 'reset'>('sign-in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      if (recoveryPending) {
        await updatePassword(password);
        setPassword('');
        setNotice('Ton mot de passe a été modifié.');
      } else if (mode === 'reset') {
        await sendPasswordReset(email.trim());
        setNotice('Si cette adresse possède un compte, un lien de réinitialisation vient de lui être envoyé.');
      } else if (mode === 'sign-in') {
        await signIn(email.trim(), password);
        setNotice('Connexion réussie.');
      } else {
        const confirmationRequired = await signUp(email.trim(), password);
        setNotice(
          confirmationRequired
            ? 'Compte créé. Vérifie ta boîte mail pour confirmer ton adresse avant de te connecter.'
            : 'Compte créé et connecté.',
        );
      }
    } catch (reason: unknown) {
      setError(reason instanceof Error ? reason.message : 'Une erreur est survenue. Réessaie.');
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    setError(null);
    setBusy(true);
    try {
      await signOut();
      onClose();
    } catch (reason: unknown) {
      setError(reason instanceof Error ? reason.message : 'La déconnexion a échoué.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-modal-title"
        className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-3 top-3 rounded-lg p-2 text-muted transition hover:bg-elevated hover:text-fg"
        >
          <X size={18} />
        </button>

        <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
          {user ? <UserRound size={22} /> : <Cloud size={22} />}
        </span>
        <h2 id="account-modal-title" className="text-xl font-bold">
          {recoveryPending ? 'Choisir un nouveau mot de passe' : user ? 'Ton compte DocClean' : 'Synchronise tes documents'}
        </h2>
        <p className="mt-2 text-sm text-muted">
          {recoveryPending
            ? 'Définis un nouveau mot de passe pour ton compte.'
            : user
            ? `Connecté avec ${user.email ?? 'ton compte'}.`
            : 'Crée un compte gratuit pour retrouver ton CV et ton plan sur tes autres appareils.'}
        </p>

        {recoveryPending ? (
          <form onSubmit={submit} className="mt-5 space-y-3">
            <div>
              <label htmlFor="account-password" className="label">Nouveau mot de passe</label>
              <input
                id="account-password"
                className="input"
                type="password"
                autoComplete="new-password"
                minLength={8}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            {error && <p role="alert" className="text-xs text-red-400">{error}</p>}
            {notice && <p role="status" className="text-xs text-accent">{notice}</p>}
            <button type="submit" disabled={busy} className="btn-primary w-full">
              {busy && <Loader2 size={16} className="animate-spin" />}
              Enregistrer le nouveau mot de passe
            </button>
          </form>
        ) : user ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-line bg-bg/50 p-4">
              <p className="flex items-center gap-2 text-sm font-medium">
                <Cloud size={16} className={syncStatus === 'error' ? 'text-red-400' : 'text-accent'} />
                {syncMessage(syncStatus)}
              </p>
              {syncError && (
                <p role="alert" className="mt-2 break-words text-xs text-red-400">
                  {syncError}
                </p>
              )}
            </div>
            {syncStatus === 'error' && (
              <button type="button" onClick={retrySync} className="btn-ghost w-full">
                <RefreshCw size={15} />
                Réessayer la synchronisation
              </button>
            )}
            {error && <p role="alert" className="text-xs text-red-400">{error}</p>}
            <button type="button" onClick={logout} disabled={busy} className="btn-ghost w-full">
              {busy ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} />}
              Se déconnecter
            </button>
          </div>
        ) : !configured ? (
          <div className="mt-5 rounded-xl border border-line bg-bg/50 p-4">
            <p className="text-sm font-semibold">Configuration nécessaire</p>
            {configurationError && <p role="alert" className="mt-2 text-xs text-red-400">{configurationError}</p>}
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Ajoute <code>VITE_SUPABASE_URL</code> et <code>VITE_SUPABASE_ANON_KEY</code> dans{' '}
              <code>.env.local</code>, puis redémarre le serveur. Les données restent locales en attendant.
            </p>
            {authError && <p role="alert" className="mt-2 text-xs text-red-400">{authError}</p>}
          </div>
        ) : (
          <form onSubmit={submit} className="mt-5 space-y-3">
            {authError && <p role="alert" className="text-xs text-red-400">{authError}</p>}
            <div>
              <label htmlFor="account-email" className="label">Adresse e-mail</label>
              <input
                id="account-email"
                className="input"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            {mode === 'sign-up' && (
              <p className="rounded-lg border border-line bg-bg/50 p-3 text-xs leading-relaxed text-muted">
                Ton CV et ton plan de rapport seront enregistrés dans le projet Supabase de DocClean pour les
                synchroniser entre tes appareils. Tes mots de passe sont gérés par Supabase et ne sont jamais
                enregistrés dans tes documents.
              </p>
            )}
            {mode !== 'reset' && <div>
              <label htmlFor="account-password" className="label">Mot de passe</label>
              <input
                id="account-password"
                className="input"
                type="password"
                autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'}
                minLength={8}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              {mode === 'sign-up' && <p className="mt-1 text-[11px] text-muted">8 caractères minimum.</p>}
            </div>}

            {error && <p role="alert" className="text-xs text-red-400">{error}</p>}
            {notice && <p role="status" className="text-xs text-accent">{notice}</p>}

            <button type="submit" disabled={busy} className="btn-primary w-full">
              {busy ? <Loader2 size={16} className="animate-spin" /> : <LogIn size={16} />}
              {mode === 'sign-in'
                ? 'Se connecter'
                : mode === 'sign-up'
                  ? 'Créer mon compte gratuit'
                  : 'Envoyer le lien de réinitialisation'}
            </button>
            {mode === 'sign-in' && (
              <button
                type="button"
                onClick={() => {
                  setMode('reset');
                  setError(null);
                  setNotice(null);
                }}
                className="w-full py-1 text-xs text-muted hover:text-fg"
              >
                Mot de passe oublié ?
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'sign-in' ? 'sign-up' : 'sign-in');
                setError(null);
                setNotice(null);
              }}
              hidden={mode === 'reset'}
              className="w-full py-1 text-xs text-muted hover:text-fg"
            >
              {mode === 'sign-in' ? 'Pas encore de compte ? Inscris-toi' : 'Déjà inscrit ? Connecte-toi'}
            </button>
            {mode === 'reset' && (
              <button
                type="button"
                onClick={() => setMode('sign-in')}
                className="w-full py-1 text-xs text-muted hover:text-fg"
              >
                Retour à la connexion
              </button>
            )}
          </form>
        )}
      </section>
    </div>
  );
}
