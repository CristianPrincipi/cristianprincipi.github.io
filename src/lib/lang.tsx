import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import { COPY, type Copy, type Lang } from "@/content";

function readSaved(): Lang | null {
  try {
    const v = localStorage.getItem("lang");
    return v === "it" || v === "en" ? v : null;
  } catch {
    return null;
  }
}

function initialLang(): Lang {
  return readSaved() ?? (/^it/i.test(navigator.language || "it") ? "it" : "en");
}

const Ctx = createContext<{ lang: Lang; t: Copy; setLang: (l: Lang) => void } | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = COPY[lang].title;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* navigazione privata: la lingua resta per questa visita */
    }
  }, [lang]);
  return <Ctx.Provider value={{ lang, t: COPY[lang], setLang }}>{children}</Ctx.Provider>;
}

export function useLang() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLang fuori da LangProvider");
  return v;
}
