'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

type SnackbarType = 'success' | 'error' | 'info';

interface SnackbarOptions {
  message: string;
  type?: SnackbarType;
  duration?: number;
}

interface SnackbarContextType {
  showSnackbar: (options: SnackbarOptions) => void;
}

const SnackbarContext = createContext<SnackbarContextType | undefined>(undefined);

export function useSnackbar() {
  const context = useContext(SnackbarContext);
  if (!context) {
    throw new Error('useSnackbar must be used within a SnackbarProvider');
  }
  return context;
}

export function SnackbarProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [type, setType] = useState<SnackbarType>('info');
  const [duration, setDuration] = useState(3000);

  const showSnackbar = useCallback(({ message, type = 'info', duration = 3000 }: SnackbarOptions) => {
    setMessage(message);
    setType(type);
    setDuration(duration);
    setIsOpen(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      const raf = requestAnimationFrame(() => setIsVisible(true));
      const timer = setTimeout(() => setIsOpen(false), duration);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(timer);
      };
    } else {
      setIsVisible(false);
      const exitTimer = setTimeout(() => setShouldRender(false), 200);
      return () => clearTimeout(exitTimer);
    }
  }, [isOpen, duration]);

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      {shouldRender && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-24 left-1/2 -translate-x-1/2 z-[80] max-w-sm w-[calc(100%-2rem)] px-4 py-3 rounded-2xl shadow-lg flex items-center justify-between gap-3 text-sm font-medium transition-all duration-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
          } ${
            type === 'success'
              ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
              : type === 'error'
              ? 'bg-rose-50 text-rose-900 border border-rose-200'
              : 'bg-slate-900 text-white'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {type === 'success' && (
              <span className="material-symbols-outlined text-[20px] text-emerald-600" aria-hidden="true">
                check_circle
              </span>
            )}
            {type === 'error' && (
              <span className="material-symbols-outlined text-[20px] text-rose-600" aria-hidden="true">
                error
              </span>
            )}
            {type === 'info' && (
              <span className="material-symbols-outlined text-[20px] text-slate-400" aria-hidden="true">
                info
              </span>
            )}
            <span>{message}</span>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Dismiss notification"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 transition-colors ml-2"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      )}
    </SnackbarContext.Provider>
  );
}