import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import * as idData from '../data/villageData';
import * as enData from '../data/villageDataEn';

const STORAGE_KEY = 'sangkuliman_lang';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'id' || saved === 'en') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'id';
  });

  const setLang = (nextLang) => {
    if (nextLang !== 'id' && nextLang !== 'en') return;
    setLangState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'en'
        ? 'Sangkuliman Tourism Village | The Living Heritage of Nature'
        : 'Desa Wisata Sangkuliman | The Living Heritage of Nature';
  }, [lang]);

  const value = useMemo(() => {
    const isEn = lang === 'en';
    const data = isEn ? enData : idData;
    const toggleLang = () => {
      setLang(lang === 'id' ? 'en' : 'id');
    };
    return {
      lang,
      isEn,
      setLang,
      toggleLang,
      data,
    };
  }, [lang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
