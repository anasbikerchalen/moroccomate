import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { I18nextProvider } from 'react-i18next';
import App from './App.tsx';
import './index.css';
import * as i18n from './i18n';
import HubErrorBoundary from './components/ui/HubErrorBoundary.tsx';
import { preloadRouteForPath } from './routeLoaders.ts';

declare global {
  interface Window {
    gtag?: (
      command: 'config' | 'event',
      targetOrEvent: string,
      params?: Record<string, any>
    ) => void;
  }
}

const initialTrackedPath =
  typeof window !== 'undefined' ? window.location.pathname + window.location.search : '';

function PageViewTracker() {
  const { pathname, search } = useLocation();
  const lastTrackedPathRef = React.useRef(initialTrackedPath);

  useEffect(() => {
    const fullPath = pathname + search;
    if (fullPath === lastTrackedPathRef.current) return;
    lastTrackedPathRef.current = fullPath;
    window.gtag?.('config', 'G-VRGKPQYHYC', { page_path: fullPath });
  }, [pathname, search]);

  return null;
}

// Auto-reload on Vite module preload failure (e.g. stale chunk or dev server restart)
window.addEventListener('vite:preloadError', () => {
  window.location.reload();
});

async function bootstrap() {
  try {
    // Keep the styled pre-rendered HTML visible until the active page chunk finishes
    // downloading (capped at 1.8s so slow networks never stall first mount).
    await Promise.race([
      preloadRouteForPath(window.location.pathname),
      new Promise<void>((resolve) => setTimeout(resolve, 1800)),
    ]);
  } catch {
    // Let React + HubErrorBoundary / retry loader handle failures cleanly.
  }

  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <I18nextProvider i18n={i18n.default}>
        <HelmetProvider>
          <BrowserRouter>
            <PageViewTracker />
            <HubErrorBoundary fallbackName="Moroccan Mate">
              <App />
            </HubErrorBoundary>
          </BrowserRouter>
        </HelmetProvider>
      </I18nextProvider>
    </React.StrictMode>,
  );
}

void bootstrap();
