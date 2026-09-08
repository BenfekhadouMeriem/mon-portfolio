import { useEffect, useRef, useState } from "react";
import { Check, Globe } from "lucide-react";
import { useI18n } from "../../i18n/I18nProvider";

/**
 * variant="navbar" → bouton minimaliste (globe + code langue) + popover élégant
 * variant="sheet"  → groupe segmenté pleine largeur (bottom sheet mobile)
 */
export default function LanguageSwitcher({
  variant = "navbar",
}: {
  variant?: "navbar" | "sheet";
}) {
  const { lang, setLang, langs, t } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (variant === "sheet") {
    return (
      <div className="lang-segment" role="group" aria-label={t("lang.select")}>
        {langs.map((l) => (
          <button
            key={l.code}
            type="button"
            className={`lang-segment-btn ${lang === l.code ? "active" : ""}`}
            onClick={() => setLang(l.code)}
            aria-pressed={lang === l.code}
            lang={l.code}
          >
            {l.label}
          </button>
        ))}
      </div>
    );
  }

  const current = langs.find((l) => l.code === lang) || langs[0];

  return (
    <div className="lang-select" ref={rootRef}>
      <button
        type="button"
        className="lang-trigger"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("lang.select")}
      >
        <Globe size={16} aria-hidden="true" />
        <span className="lang-trigger-code">{current.short}</span>
      </button>

      {open && (
        <ul className="lang-menu" role="listbox" aria-label={t("lang.select")} tabIndex={-1}>
          {langs.map((l) => (
            <li key={l.code} role="none">
              <button
                type="button"
                role="option"
                aria-selected={lang === l.code}
                className={`lang-option ${lang === l.code ? "active" : ""}`}
                lang={l.code}
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
              >
                <span>{l.label}</span>
                {lang === l.code && <Check size={14} aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
