import { useState, useEffect } from "react";
import { Home, User, Code, Briefcase, Award, Mail, X, Menu, BriefcaseBusiness, Network } from "lucide-react";
import { useI18n } from "../../i18n/I18nProvider";
import LanguageSwitcher from "./LanguageSwitcher";

const links = [
  { href: "#home", key: "nav.home", Icon: Home },
  { href: "#about", key: "nav.about", Icon: User },
  { href: "#projects", key: "nav.projects", Icon: Briefcase },
  { href: "#experience", key: "nav.experience", Icon: BriefcaseBusiness },
  { href: "#skills", key: "nav.skills", Icon: Code },
  { href: "#certificates", key: "nav.certificates", Icon: Award },
  { href: "#contact", key: "nav.contact", Icon: Mail },
];

const Navbar = () => {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sheetOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSheetOpen(false); };
    if (sheetOpen) document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [sheetOpen]);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      {/* SVG defs for gradient-stroked icons (theme #A020F0 → #FA6D60) */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <linearGradient id="navGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="26" y2="26">
            <stop offset="0%" stopColor="#A020F0" />
            <stop offset="100%" stopColor="#FA6D60" />
          </linearGradient>
        </defs>
      </svg>

      <div className="navbar-inner">
        <a href="#home" className="logo-link" aria-label="Meriem Benfekhadou">
          <span className="logo">Meriem {'</>'}</span>
        </a>

        {/* Desktop nav : toutes les sections accessibles */}
        <nav className="nav-links" aria-label={t("nav.title")}>
          <ul>
            {links.map(({ href, key }) => (
              <li key={href}>
                <a href={href} className="nav-link">{t(key)}</a>
              </li>
            ))}
          </ul>
        </nav>


        <div className="navbar-actions">
          <LanguageSwitcher variant="navbar" />

          {/* Mobile trigger -> bottom sheet */}
          <button
            type="button"
            className="menu-toggle grad-icon-btn"
            onClick={() => setSheetOpen((v) => !v)}
            aria-label={sheetOpen ? t("nav.close") : t("nav.open")}
            aria-expanded={sheetOpen}
            aria-controls="mobile-nav-sheet"
            aria-haspopup="dialog"
          >
            {sheetOpen ? <X size={24} strokeWidth={2.25} aria-hidden="true" /> : <Menu size={24} strokeWidth={2.25} aria-hidden="true" />}
          </button>
        </div>
      </div>


      {/* Mobile bottom sheet */}
      <div
        className={`bottom-sheet-backdrop ${sheetOpen ? "open" : ""}`}
        onClick={() => setSheetOpen(false)}
      />
      <div
        id="mobile-nav-sheet"
        className={`bottom-sheet ${sheetOpen ? "open" : ""}`}
        aria-hidden={!sheetOpen}
        role="dialog"
        aria-modal="true"
        aria-label={t("nav.title")}
      >
        <div className="bottom-sheet-handle" />
        <div className="bottom-sheet-header">
          <span className="bottom-sheet-title">{t("nav.title")}</span>
          <button
            className="bottom-sheet-close"
            onClick={() => setSheetOpen(false)}
            aria-label={t("nav.close")}
          >
            <X size={20} stroke="url(#navGrad)" strokeWidth={2.25} />
          </button>
        </div>
        <ul className="bottom-sheet-list">
          {links.map(({ href, key, Icon }) => (
            <li key={href}>
              <a href={href} onClick={() => setSheetOpen(false)}>
                <span className="sheet-icon">
                  <Icon size={20} stroke="url(#navGrad)" strokeWidth={2.25} />
                </span>
                <span>{t(key)}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="bottom-sheet-lang">
          <LanguageSwitcher variant="sheet" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
