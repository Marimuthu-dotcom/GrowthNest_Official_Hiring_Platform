import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import appConfig from '../config/appConfig';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [demoRole, setDemoRoleState] = useState(() => {
    try {
      return localStorage.getItem(appConfig.demoRoleStorageKey) || null;
    } catch {
      return null;
    }
  });

  const [savedJobIds, setSavedJobIds] = useState(() => {
    try {
      const stored = localStorage.getItem(appConfig.savedJobsStorageKey);
      return stored ? JSON.parse(stored) : [1, 3];
    } catch {
      return [1, 3];
    }
  });

  const [intendedRoute, setIntendedRoute] = useState(null);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      if (demoRole) {
        localStorage.setItem(appConfig.demoRoleStorageKey, demoRole);
      } else {
        localStorage.removeItem(appConfig.demoRoleStorageKey);
      }
    } catch {
      // Ignore storage quota issues
    }
  }, [demoRole]);

  useEffect(() => {
    try {
      localStorage.setItem(appConfig.savedJobsStorageKey, JSON.stringify(savedJobIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedJobIds]);

  const setDemoRole = useCallback((role) => {
    setDemoRoleState(role);
  }, []);

  const signOutDemo = useCallback(() => {
    setDemoRoleState(null);
  }, []);

  const toggleSavedJob = useCallback((jobId) => {
    const id = Number(jobId);
    setSavedJobIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const isJobSaved = useCallback(
    (jobId) => savedJobIds.includes(Number(jobId)),
    [savedJobIds]
  );

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback((message, type = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  return (
    <AppContext.Provider
      value={{
        demoRole,
        setDemoRole,
        signOutDemo,
        savedJobIds,
        toggleSavedJob,
        isJobSaved,
        intendedRoute,
        setIntendedRoute,
        toasts,
        notify,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
