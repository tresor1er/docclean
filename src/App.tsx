import { useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AccountModal from './components/AccountModal';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ProModal from './components/ProModal';
import { AppDataProvider, useAppData } from './context/AppDataContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProProvider } from './context/ProContext';
import { useLocalStorage } from './lib/storage';
import Editor from './pages/Editor';
import Landing from './pages/Landing';
import ReportPlanner from './pages/ReportPlanner';

type Theme = 'dark' | 'light';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [theme, setTheme] = useLocalStorage<Theme>('docclean:theme', 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
  }, [theme]);

  return (
    <AuthProvider>
      <ProProvider>
        <AppDataProvider>
          <AppContent theme={theme} setTheme={setTheme} />
        </AppDataProvider>
      </ProProvider>
    </AuthProvider>
  );
}

function AppContent({
  theme,
  setTheme,
}: {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}) {
  const { configured, recoveryPending, user } = useAuth();
  const { ready } = useAppData();
  const [accountOpen, setAccountOpen] = useState(false);
  const openAccount = useCallback(() => setAccountOpen(true), []);
  const closeAccount = useCallback(() => setAccountOpen(false), []);

  useEffect(() => {
    if (recoveryPending) setAccountOpen(true);
  }, [recoveryPending]);

  return (
    <>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <Navbar
          theme={theme}
          onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          userEmail={user?.email ?? null}
          accountEnabled={configured || import.meta.env.DEV}
          onOpenAccount={openAccount}
        />
        <main className="flex-1">
          {ready ? (
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/cv" element={<Editor />} />
              <Route path="/rapport" element={<ReportPlanner />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          ) : (
            <div className="mx-auto max-w-xl px-4 py-20 text-center" role="status">
              <p className="text-sm text-muted">Chargement de tes documents…</p>
            </div>
          )}
        </main>
        <Footer />
      </div>
      <ProModal />
      <AccountModal open={accountOpen} onClose={closeAccount} />
    </>
  );
}
