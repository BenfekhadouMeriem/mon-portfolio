import { useI18n } from '../../i18n/I18nProvider';

const links = [
  { href: '#home', key: 'nav.home' },
  { href: '#about', key: 'nav.about' },
  { href: '#projects', key: 'nav.projects' },
  { href: '#experience', key: 'nav.experience' },
  { href: '#skills', key: 'nav.skills' },
  { href: '#certificates', key: 'nav.certificates' },
  { href: '#contact', key: 'nav.contact' },
];

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="footer">
      <div className="footer-left">
        <h2 className="logo">Meriem&lt;/&gt;</h2>
        <p>{t('footer.rights')}</p>
      </div>
      <div className="footer-right">
        <nav className="footer-nav" aria-label={t('nav.title')}>
          {links.map((l) => (
            <a key={l.href} href={l.href}>{t(l.key)}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
