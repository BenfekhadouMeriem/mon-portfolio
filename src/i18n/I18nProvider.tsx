import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  LANGS,
  translations,
  type Dir,
  type LangCode,
  type LangMeta,
} from "./translations";

const STORAGE_KEY = "portfolio-lang";
const DEFAULT_LANG: LangCode = "en";

export type TranslateVars = Record<string, string | number>;

export interface I18nValue {
  lang: LangCode;
  dir: Dir;
  setLang: (next: string | null | undefined) => void;
  t: (key: string, vars?: TranslateVars | null) => string;
  langs: LangMeta[];
}

const I18nContext = createContext<I18nValue | null>(null);

function normalize(code: string | null | undefined): LangCode | null {
  if (!code) return null;
  const base = String(code).toLowerCase().slice(0, 2);
  return LANGS.some((l) => l.code === base) ? (base as LangCode) : null;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<LangCode>(DEFAULT_LANG);

  // Restore persisted choice after hydration
  useEffect(() => {
    let stored: LangCode | null = null;
    try {
      stored = normalize(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      stored = null;
    }
    setLang(stored || DEFAULT_LANG);
  }, []);

  const dir = useMemo<Dir>(
    () => LANGS.find((l) => l.code === lang)?.dir || "ltr",
    [lang],
  );

  // Apply lang/dir on <html> so RTL cascades to the whole page
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", dir);
    document.body.classList.toggle("rtl", dir === "rtl");
    document.body.setAttribute("data-lang", lang);
  }, [lang, dir]);

  const changeLang = useCallback((next: string | null | undefined) => {
    const code = normalize(next);
    if (!code) return;
    setLang(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* storage unavailable — language still applies for this session */
    }
  }, []);

  const t = useCallback(
    (key: string, vars?: TranslateVars | null) => {
      const dict = translations[lang] || translations[DEFAULT_LANG];
      let str = dict[key] ?? translations[DEFAULT_LANG][key] ?? key;
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
        }
      }
      return str;
    },
    [lang],
  );

  const value = useMemo<I18nValue>(
    () => ({ lang, dir, setLang: changeLang, t, langs: LANGS }),
    [lang, dir, changeLang, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
