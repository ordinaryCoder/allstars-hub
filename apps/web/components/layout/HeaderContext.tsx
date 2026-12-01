'use client';

import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
  useCallback,
} from 'react';

export interface HeaderConfig {
  title?: string;
  backHref?: string;
}

interface HeaderContextValue {
  headerConfig: HeaderConfig;
  setHeaderConfig: (config: HeaderConfig) => void;
  resetHeaderConfig: () => void;
}

const HeaderContext = createContext<HeaderContextValue | null>(null);

export function HeaderProvider({ children }: { children: React.ReactNode }) {
  const [headerConfig, setHeaderConfigState] = useState<HeaderConfig>({});

  const setHeaderConfig = useCallback((config: HeaderConfig) => {
    setHeaderConfigState((prev) => {
      if (prev.title === config.title && prev.backHref === config.backHref) {
        return prev;
      }
      return config;
    });
  }, []);

  const resetHeaderConfig = useCallback(() => {
    setHeaderConfigState({});
  }, []);

  const value = useMemo(
    () => ({ headerConfig, setHeaderConfig, resetHeaderConfig }),
    [headerConfig, setHeaderConfig, resetHeaderConfig]
  );

  return <HeaderContext.Provider value={value}>{children}</HeaderContext.Provider>;
}

export function useHeaderContext() {
  const context = useContext(HeaderContext);
  return (
    context || {
      headerConfig: {},
      setHeaderConfig: () => {},
      resetHeaderConfig: () => {},
    }
  );
}

/**
 * Hook for client components to set header title / back arrow
 */
export function useHeader(config: HeaderConfig) {
  const { setHeaderConfig, resetHeaderConfig } = useHeaderContext();

  useEffect(() => {
    setHeaderConfig(config);
    return () => {
      resetHeaderConfig();
    };
  }, [config.title, config.backHref, setHeaderConfig, resetHeaderConfig]);
}

/**
 * Client component that can be rendered directly inside Server Components (pages)
 * to declaratively set header title and back navigation without converting the page to 'use client'.
 */
export function HeaderSetter({ title, backHref }: HeaderConfig) {
  const { setHeaderConfig, resetHeaderConfig } = useHeaderContext();

  useEffect(() => {
    setHeaderConfig({ title, backHref });
    return () => {
      resetHeaderConfig();
    };
  }, [title, backHref, setHeaderConfig, resetHeaderConfig]);

  return null;
}
