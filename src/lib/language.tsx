import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type LanguageCode = "en" | "hi" | "gu" | "mr";

export const LANGUAGES: { code: LanguageCode; native: string; english: string }[] = [
  { code: "en", native: "English", english: "English" },
  { code: "hi", native: "हिन्दी", english: "Hindi" },
  { code: "gu", native: "ગુજરાતી", english: "Gujarati" },
  { code: "mr", native: "मराठी", english: "Marathi" },
];

type Ctx = {
  language: LanguageCode | null;
  setLanguage: (code: LanguageCode) => void;
};

const LanguageContext = createContext<Ctx | undefined>(undefined);
const STORAGE_KEY = "app.language";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
      if (saved) setLanguageState(saved);
    } catch {}
  }, []);

  const setLanguage = (code: LanguageCode) => {
    setLanguageState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {}
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}