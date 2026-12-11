import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Compact ID / EN language toggle pill.
 * Variants:
 * - 'light': for light backgrounds (scrolled navbar, sticky sub-page navs)
 * - 'dark': for transparent dark hero navbar or dark mobile drawer
 */
export default function LanguageSwitcher({ variant = 'light', className = '' }) {
  const { lang, setLang } = useLanguage();

  const isDark = variant === 'dark';

  return (
    <div
      role="group"
      aria-label={lang === 'en' ? 'Choose language' : 'Pilih bahasa'}
      className={`inline-flex items-center rounded-full p-0.5 border text-[11px] font-bold tracking-wider transition-colors shrink-0 ${
        isDark
          ? 'bg-white/15 border-white/25 text-white backdrop-blur-md'
          : 'bg-cream-100 border-stone-200/90 text-stone-700'
      } ${className}`}
    >
      <Globe
        className={`w-3.5 h-3.5 ml-2 mr-1 shrink-0 ${
          isDark ? 'text-gold-300' : 'text-gold-600'
        }`}
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => setLang('id')}
        aria-pressed={lang === 'id'}
        title="Bahasa Indonesia"
        className={`px-2 py-1 rounded-full transition-all cursor-pointer leading-none ${
          lang === 'id'
            ? isDark
              ? 'bg-gold-500 text-forest-950 shadow-sm'
              : 'bg-forest-900 text-white shadow-sm'
            : isDark
            ? 'text-stone-200 hover:text-white'
            : 'text-stone-500 hover:text-forest-950'
        }`}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        title="English"
        className={`px-2 py-1 rounded-full transition-all cursor-pointer leading-none ${
          lang === 'en'
            ? isDark
              ? 'bg-gold-500 text-forest-950 shadow-sm'
              : 'bg-forest-900 text-white shadow-sm'
            : isDark
            ? 'text-stone-200 hover:text-white'
            : 'text-stone-500 hover:text-forest-950'
        }`}
      >
        EN
      </button>
    </div>
  );
}
