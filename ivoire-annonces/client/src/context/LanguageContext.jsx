import { createContext, useContext, useState } from 'react';
import { translations, defaultLang } from '../services/translations';

const LanguageContext = createContext(null);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage doit être utilisé dans un LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('lang');
    return saved || defaultLang;
  });

  const t = (keyPath) => {
    const keys = keyPath.split('.');
    let value = translations[lang];
    for (const key of keys) {
      if (value && value[key] !== undefined) {
        value = value[key];
      } else {
        return translations['fr'][keyPath] || keyPath;
      }
    }
    return value;
  };

  const changeLang = (newLang) => {
    setLang(newLang);
    localStorage.setItem('lang', newLang);
  };

  const value = {
    lang,
    t,
    changeLang,
    isFrench: lang === 'fr',
    isEnglish: lang === 'en',
  };

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
};
