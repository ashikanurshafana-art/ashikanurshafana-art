import React, { createContext, useContext, useState } from 'react';

export type Lang = 'id' | 'en';

interface LocaleContextValue {
  lang: Lang;
  toggleLang: () => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  lang: 'id',
  toggleLang: () => {},
});

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>('id');
  const toggleLang = () => setLang((prev) => (prev === 'id' ? 'en' : 'id'));

  return (
    <LocaleContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => useContext(LocaleContext);
