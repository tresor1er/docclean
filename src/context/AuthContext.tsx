import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

interface AuthContextValue {
  client: SupabaseClient | null;
  configured: boolean;
  loading: boolean;
  user: User | null;
  authError: string | null;
  recoveryPending: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<boolean>;
  sendPasswordReset: (email: string) => Promise<void>;
  updatePassword: (password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function validateConfiguration(url: string, anonKey: string): string | null {
  if (!url && !anonKey) return null;
  if (!url || !anonKey) return 'Renseigne à la fois VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY.';
  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
      return 'VITE_SUPABASE_URL doit utiliser http:// ou https://.';
    }
  } catch {
    return 'VITE_SUPABASE_URL doit être une URL valide.';
  }
  return null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const url = import.meta.env.VITE_SUPABASE_URL?.trim() ?? '';
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? '';
  const configurationError = validateConfiguration(url, anonKey);
  const client = useMemo(
    () => (url && anonKey && !configurationError ? createClient(url, anonKey) : null),
    [url, anonKey, configurationError],
  );
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [recoveryPending, setRecoveryPending] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (!client) {
      if (configurationError && import.meta.env.DEV) {
        console.error('Configuration Supabase invalide :', configurationError);
      }
      setLoading(false);
      return;
    }

    let active = true;
    const {
      data: { subscription },
    } =     client.auth.onAuthStateChange((event, session) => {
      if (active) setUser(session?.user ?? null);
      if (active && event === 'PASSWORD_RECOVERY') setRecoveryPending(true);
    });

    void client.auth
      .getSession()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) throw error;
        setUser(data.session?.user ?? null);
      })
      .catch((error: unknown) => {
        if (active) {
          console.error('Impossible de récupérer la session Supabase.', error);
          setAuthError(error instanceof Error ? error.message : 'Impossible de récupérer la session.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [client, configurationError]);

  const signIn = useCallback(
    async (email: string, password: string) => {
      if (!client) throw new Error('Supabase n’est pas configuré.');
      const { error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw error;
    },
    [client],
  );

  const signUp = useCallback(
    async (email: string, password: string) => {
      if (!client) throw new Error('Supabase n’est pas configuré.');
      const { data, error } = await client.auth.signUp({ email, password });
      if (error) throw error;
      return data.session === null;
    },
    [client],
  );

  const signOut = useCallback(async () => {
    if (!client) throw new Error('Supabase n’est pas configuré.');
    const { error } = await client.auth.signOut();
    if (error) throw error;
  }, [client]);

  const sendPasswordReset = useCallback(
    async (email: string) => {
      if (!client) throw new Error('Supabase n’est pas configuré.');
      const { error } = await client.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/`,
      });
      if (error) throw error;
    },
    [client],
  );

  const updatePassword = useCallback(
    async (password: string) => {
      if (!client) throw new Error('Supabase n’est pas configuré.');
      const { error } = await client.auth.updateUser({ password });
      if (error) throw error;
      setRecoveryPending(false);
    },
    [client],
  );

  const value = useMemo(
    () => ({
      client,
      configured: client !== null,
      loading,
      user,
      recoveryPending,
      authError,
      signIn,
      signUp,
      sendPasswordReset,
      updatePassword,
      signOut,
    }),
    [
      client,
      loading,
      user,
      recoveryPending,
      authError,
      signIn,
      signUp,
      sendPasswordReset,
      updatePassword,
      signOut,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth doit être utilisé dans <AuthProvider>');
  return context;
}
