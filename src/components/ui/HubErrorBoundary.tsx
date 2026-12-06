import React, { Component, ReactNode } from 'react';
import { RotateCcw, AlertTriangle, Home } from 'lucide-react';
import i18n from '../../i18n';

interface Props {
  children: ReactNode;
  fallbackName?: string;
  onReset?: () => void;
}

interface State {
  error: Error | null;
}

const NON_DEFAULT_LOCALES = new Set(['fr', 'es', 'de', 'ar']);

function getSafeCopy(fallbackName?: string) {
  let lang = 'en';
  try {
    lang = (i18n.resolvedLanguage || i18n.language || 'en').slice(0, 2).toLowerCase();
  } catch {
    lang = 'en';
  }
  const safeT = (key: string, defaultValue: string, options?: Record<string, string>) => {
    try {
      return i18n.t(key, { defaultValue, ...options });
    } catch {
      return defaultValue;
    }
  };
  const homeHref = NON_DEFAULT_LOCALES.has(lang) ? `/${lang}` : '/';
  return {
    dir: lang === 'ar' ? ('rtl' as const) : ('ltr' as const),
    homeHref,
    heading: fallbackName
      ? safeT('errorBoundary.unavailable', `${fallbackName} Unavailable`, { name: fallbackName })
      : safeT('errorBoundary.title', 'Something went wrong'),
    description: safeT(
      'errorBoundary.description',
      'An unexpected error occurred while rendering this section. You can try again or return to the home page.'
    ),
    tryAgain: safeT('errorBoundary.tryAgain', 'Try Again'),
    returnHome: safeT('errorBoundary.returnHome', 'Return Home'),
  };
}

export class HubErrorBoundary extends Component<Props, State> {
  public state: State = { error: null };

  public static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Uncaught error in component:', error, errorInfo);
    if (
      error.message?.includes('Failed to fetch dynamically imported module') ||
      error.name === 'ChunkLoadError'
    ) {
      const reloadKey = 'chunk_reload_' + window.location.pathname;
      try {
        const lastReload = Number(sessionStorage.getItem(reloadKey) || '0');
        if (!lastReload || Date.now() - lastReload > 10000) {
          sessionStorage.setItem(reloadKey, String(Date.now()));
          window.location.reload();
        }
      } catch {
        window.location.reload();
      }
    }
  }

  private handleReset = () => {
    const err = this.state.error;
    if (
      err?.message?.includes('Failed to fetch dynamically imported module') ||
      err?.name === 'ChunkLoadError'
    ) {
      window.location.reload();
      return;
    }
    this.setState({ error: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  public render() {
    if (this.state.error) {
      const isDev = import.meta.env.DEV;
      const copy = getSafeCopy(this.props.fallbackName);
      return (
        <div
          dir={copy.dir}
          className="p-6 md:p-12 max-w-2xl mx-auto my-8 rounded-3xl bg-[#FFFDF9] border border-[#E9D8C8] shadow-xl text-center space-y-6"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/10 text-amber-700 mb-2">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-2xl font-bold text-[#29231F]">
              {copy.heading}
            </h2>
            <p className="text-[#71685F] max-w-md mx-auto text-sm md:text-base">
              {copy.description}
            </p>
          </div>

          {isDev && this.state.error && (
            <div dir="ltr" className="text-left bg-stone-950 text-amber-400 p-4 rounded-xl text-xs overflow-x-auto max-h-48 border border-stone-800 font-mono">
              <p className="font-bold mb-1 text-red-400">{this.state.error.name}: {this.state.error.message}</p>
              <pre className="text-stone-400 whitespace-pre-wrap">{this.state.error.stack}</pre>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C9A84C] hover:bg-[#b5953f] text-white font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {copy.tryAgain}
            </button>
            <a
              href={copy.homeHref}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F5EBE1] hover:bg-[#EADBCE] text-[#29231F] font-semibold transition-colors"
            >
              <Home className="w-4 h-4" />
              {copy.returnHome}
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default HubErrorBoundary;
