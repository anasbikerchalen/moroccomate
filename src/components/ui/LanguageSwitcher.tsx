import React, { useState, useRef, useEffect } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import i18next from '../../i18n';
import { useProfileStore } from '../../state/profileStore';
import {
  SUPPORTED_LANGS,
  LANG_META,
  extractLangFromPath,
  localizePath,
  type AppLanguage,
} from '../../utils/localeRouting';

interface LanguageSwitcherProps {
  compact?: boolean;
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  compact = false,
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const setStoreLanguage = useProfileStore((s) => s.setLanguage);

  const { lang: currentLang, basePath } = extractLangFromPath(location.pathname);
  const currentMeta = LANG_META[currentLang];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (nextLang: AppLanguage) => {
    setOpen(false);
    if (nextLang === currentLang) return;

    i18next.changeLanguage(nextLang);
    setStoreLanguage(nextLang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = nextLang;
      document.documentElement.dir = LANG_META[nextLang].dir;
    }

    const nextUrl = `${localizePath(basePath, nextLang)}${location.search}${location.hash}`;
    navigate(nextUrl, { replace: false });
  };

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Choose language"
        title="Language / Langue / Idioma / Sprache / اللغة"
        className={`inline-flex items-center min-h-[40px] ${compact ? 'gap-1 px-2.5 py-2 sm:gap-1.5 sm:px-3' : 'gap-1.5 px-3 py-2'} rounded-full bg-[#FFFDF9] hover:bg-white border border-[#E6DCCB] shadow-xs hover:border-[#5E6D3B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6D3B]/40 transition-colors duration-150 cursor-pointer text-[#1F241D]`}
      >
        <Globe className="w-3.5 h-3.5 text-[#7B5C15] shrink-0" />
        <span className="font-sans text-xs font-bold tracking-wide">{currentMeta.shortCode}</span>
        {!compact && (
          <span className="hidden lg:inline font-sans text-xs text-[#615B52] font-medium">
            · {currentMeta.nativeLabel}
          </span>
        )}
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#615B52] transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Language options"
          className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-48 rounded-2xl bg-[#FFFDF9] border border-[#E6DCCB] shadow-[0_16px_40px_rgba(60,40,25,0.16)] py-1.5 z-50"
        >
          {SUPPORTED_LANGS.map((code) => {
            const meta = LANG_META[code];
            const isActive = code === currentLang;
            return (
              <button
                key={code}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => handleSelect(code)}
                dir={meta.dir}
                className={`w-full min-h-[40px] px-3.5 py-2 text-left rtl:text-right flex items-center justify-between text-xs font-sans transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#EEF2E6] text-[#1F241D] font-bold'
                    : 'text-[#1F241D] hover:bg-[#FAF7F2] font-medium'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="inline-block w-6 text-[11px] font-bold uppercase tracking-wider text-[#7B5C15]">
                    {meta.shortCode}
                  </span>
                  <span>{meta.nativeLabel}</span>
                </span>
                {isActive && <Check className="w-3.5 h-3.5 text-[#5E6D3B] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
