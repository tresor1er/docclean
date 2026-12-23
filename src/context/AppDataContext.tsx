import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';
import { DEFAULT_CV_STATE, normalizeCvState } from '../data/cvDefaults';
import { DEFAULT_PLAN_INPUT, normalizePlanInput, type PlanInput } from '../lib/reportPlan';
import { readLocalStorage } from '../lib/storage';
import type { CvState } from '../types/cv';
import { useAuth } from './AuthContext';

const CV_STORAGE_KEY = 'docclean:cv:v1';
const PLAN_STORAGE_KEY = 'docclean:report:v1';

type SyncStatus = 'local' | 'loading' | 'syncing' | 'synced' | 'error';

interface AppDataContextValue {
  cvState: CvState;
  setCvState: Dispatch<SetStateAction<CvState>>;
  planInput: PlanInput;
  setPlanInput: Dispatch<SetStateAction<PlanInput>>;
  ready: boolean;
  syncStatus: SyncStatus;
  syncError: string | null;
  retrySync: () => void;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const { client, loading: authLoading, user } = useAuth();
  const [cvState, setCvState] = useState(() => readLocalStorage(CV_STORAGE_KEY, DEFAULT_CV_STATE, normalizeCvState));
  const [planInput, setPlanInput] = useState(() => readLocalStorage(PLAN_STORAGE_KEY, DEFAULT_PLAN_INPUT, normalizePlanInput));
  const [ready, setReady] = useState(false);
  const [hydratedUserId, setHydratedUserId] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('local');
  const [syncError, setSyncError] = useState<string | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [saveAttempt, setSaveAttempt] = useState(0);

  const retrySync = useCallback(() => {
    if (user && hydratedUserId !== user.id) {
      const confirmed = window.confirm(
        'Réessayer le chargement depuis le cloud ? Si des documents existent sur le compte, ils remplaceront la copie locale de cet appareil.',
      );
      if (confirmed) setLoadAttempt((attempt) => attempt + 1);
      return;
    }
    setSaveAttempt((attempt) => attempt + 1);
  }, [user, hydratedUserId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CV_STORAGE_KEY, JSON.stringify(cvState));
      window.localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(planInput));
    } catch {
      setSyncError('Le stockage local est indisponible sur cet appareil.');
    }
  }, [cvState, planInput]);

  useEffect(() => {
    if (authLoading) return;

    const userId = user?.id;
    if (!client || !userId) {
      setHydratedUserId(null);
      setReady(true);
      setSyncStatus('local');
      setSyncError(null);
      return;
    }

    let active = true;
    setReady(false);
    setHydratedUserId(null);
    setSyncStatus('loading');
    setSyncError(null);

    const hydrate = async () => {
      const { data, error } = await client
        .from('user_documents')
        .select('cv_state, plan_input')
        .eq('user_id', userId)
        .maybeSingle();

      if (!active) return;
      if (error) throw error;

      if (data) {
        setCvState(normalizeCvState(data.cv_state));
        setPlanInput(normalizePlanInput(data.plan_input));
      } else {
        const { error: saveError } = await client.from('user_documents').upsert(
          {
            user_id: userId,
            cv_state: readLocalStorage(CV_STORAGE_KEY, DEFAULT_CV_STATE, normalizeCvState),
            plan_input: readLocalStorage(PLAN_STORAGE_KEY, DEFAULT_PLAN_INPUT, normalizePlanInput),
          },
          { onConflict: 'user_id' },
        );
        if (!active) return;
        if (saveError) throw saveError;
      }

      setHydratedUserId(userId);
      setSyncStatus('synced');
      setReady(true);
    };

    void hydrate().catch((error: unknown) => {
      if (!active) return;
      console.error('Impossible de charger les données du compte.', error);
      setSyncError(error instanceof Error ? error.message : 'Erreur inconnue de synchronisation.');
      setSyncStatus('error');
      setReady(true);
    });

    return () => {
      active = false;
    };
  }, [authLoading, client, user?.id, loadAttempt]);

  useEffect(() => {
    const userId = user?.id;
    if (!client || !userId || hydratedUserId !== userId || !ready) return;

    let active = true;
    const timeout = window.setTimeout(() => {
      setSyncStatus('syncing');
      setSyncError(null);
      void (async () => {
        try {
          const { error } = await client.from('user_documents').upsert(
            {
              user_id: userId,
              cv_state: cvState,
              plan_input: planInput,
              updated_at: new Date().toISOString(),
            },
            { onConflict: 'user_id' },
          );
          if (error) throw error;
          if (active) setSyncStatus('synced');
        } catch (error: unknown) {
          if (!active) return;
          console.error('Impossible de synchroniser les données du compte.', error);
          setSyncError(error instanceof Error ? error.message : 'Erreur inconnue de synchronisation.');
          setSyncStatus('error');
        }
      })();
    }, 700);

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [client, user?.id, hydratedUserId, ready, cvState, planInput, saveAttempt]);

  const value = useMemo(
    () => ({ cvState, setCvState, planInput, setPlanInput, ready, syncStatus, syncError, retrySync }),
    [cvState, planInput, ready, syncStatus, syncError, retrySync],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData(): AppDataContextValue {
  const context = useContext(AppDataContext);
  if (!context) throw new Error('useAppData doit être utilisé dans <AppDataProvider>');
  return context;
}
