import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { PORTFOLIO_NAVIGATION } from '../../data/portfolio';

export default function Navbar() {
  const { state } = usePortfolio();
  const { settings } = state;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#accueil');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = PORTFOLIO_NAVIGATION.map((item) => {
        const el = document.querySelector(item.href);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return { href: item.href, top: rect.top };
      }).filter((v): v is { href: string; top: number } => v !== null);

      const current = offsets.reduce(
        (acc, item) => (item.top <= window.innerHeight * 0.38 ? item.href : acc),
        '#accueil'
      );
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const fullName = `${settings.firstName} ${settings.lastName}`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[var(--pf-border)] bg-[var(--pf-bg)]/88 py-4 backdrop-blur-md'
            : 'bg-transparent py-6 md:py-8'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-16">
          <a
            href="#accueil"
            className="group inline-flex items-center gap-2.5 font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-[0.14em] text-[var(--pf-fg)]"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--pf-accent)] transition-transform duration-300 group-hover:scale-125" />
            <span>{fullName}</span>
          </a>

          <nav aria-label="Navigation principale" className="hidden items-center gap-10 md:flex">
            {PORTFOLIO_NAVIGATION.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="group relative py-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--pf-fg)]/80 transition-colors duration-300 hover:text-[var(--pf-fg)]"
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[var(--pf-accent)] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--pf-border)] text-[var(--pf-fg)] transition-colors hover:border-[var(--pf-accent)] hover:bg-[var(--pf-accent)]/15 md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[var(--pf-bg)] px-6 pb-10 pt-28 transition-all duration-500 md:hidden ${
          menuOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-4 opacity-0'
        }`}
      >
        <nav aria-label="Navigation mobile" className="flex flex-col gap-6">
          {PORTFOLIO_NAVIGATION.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="group flex items-baseline gap-4 border-b border-[var(--pf-border)] pb-4"
            >
              <span className="text-xs font-medium tracking-[0.2em] text-[var(--pf-accent)]">
                0{idx + 1}
              </span>
              <span className="font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-[var(--pf-fg)] transition-colors group-hover:text-[var(--pf-accent)]">
                {item.label}
              </span>
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[var(--pf-muted)]">
          <span>{settings.roleLabel}</span>
          <span className="h-2 w-2 rounded-full bg-[var(--pf-accent)]" />
        </div>
      </div>
    </>
  );
}
