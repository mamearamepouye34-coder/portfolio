import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { downloadFile } from '../../lib/downloadFile';
import { SplitWordReveal } from './AnimatedText';

export default function ContactSection() {
  const { state } = usePortfolio();
  const { settings } = state;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(settings.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${settings.contactEmail}`;
    }
  };

  const fullName = `${settings.firstName} ${settings.lastName}`;

  return (
    <footer
      id="contact"
      className="relative bg-[var(--pf-bg)] pb-12 pt-28 text-[var(--pf-fg)] sm:pt-36 lg:pt-44"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="mb-8 flex items-center gap-3 sm:mb-12">
          <span className="h-[1px] w-8 bg-[var(--pf-accent)]" />
          <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--pf-muted)]">
            Contact
          </span>
        </div>

        <SplitWordReveal
          as="h2"
          text={settings.contactHeadline}
          className="max-w-5xl font-[family-name:var(--font-heading)] text-[clamp(2.5rem,7vw,6.2rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-[var(--pf-display)]"
        />

        <div className="mt-14 flex flex-col justify-between gap-10 border-y border-[var(--pf-border)] py-12 md:mt-20 md:flex-row md:items-center">
          <div>
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--pf-muted)]">
              Adresse e-mail
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${settings.contactEmail}`}
                className="font-[family-name:var(--font-heading)] text-xl font-bold tracking-tight text-[var(--pf-fg)] underline decoration-[var(--pf-accent)] decoration-2 underline-offset-8 transition-colors hover:text-[var(--pf-accent)] sm:text-3xl"
              >
                {settings.contactEmail}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copier l'adresse e-mail"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--pf-border)] px-3.5 py-1.5 text-xs font-medium text-[var(--pf-fg)]/75 transition-colors hover:border-[var(--pf-accent)] hover:bg-[var(--pf-accent)]/15 hover:text-[var(--pf-fg)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--pf-fg)]" />
                    <span>Copié</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copier</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {settings.cvUrl && (
              <a
                href={settings.cvUrl}
                download="CV-Mame-Arame-Pouye.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e: MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  void downloadFile(settings.cvUrl, 'CV-Mame-Arame-Pouye.pdf');
                }}
                className="group inline-flex items-center gap-3 rounded-full border border-[var(--pf-border)] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--pf-fg)] transition-colors duration-300 hover:border-[var(--pf-accent)] hover:bg-[var(--pf-accent)] hover:text-[var(--pf-accent-fg)]"
              >
                <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                <span>{settings.cvLabel || 'Télécharger mon CV'}</span>
              </a>
            )}

            <a
              href={`mailto:${settings.contactEmail}`}
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-[var(--pf-fg)] bg-[var(--pf-fg)] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pf-bg)] transition-colors duration-300 hover:border-[var(--pf-accent)] hover:text-[var(--pf-accent-fg)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-full bg-[var(--pf-accent)] transition-transform duration-500 group-hover:translate-y-0"
                style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
              />
              <span className="relative z-10">{settings.contactCtaLabel}</span>
              <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-8">
            {settings.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--pf-fg)]/75 transition-colors hover:text-[var(--pf-fg)]"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--pf-accent)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>

          <div className="flex items-center justify-between gap-6 text-xs tracking-[0.14em] text-[var(--pf-muted)] sm:justify-end">
            <span>
              &copy; {new Date().getFullYear()} {fullName}
            </span>
            <Link
              to="/admin"
              className="uppercase tracking-[0.18em] opacity-60 transition-opacity hover:opacity-100"
            >
              Admin
            </Link>
            <a
              href="#accueil"
              className="group inline-flex items-center gap-1.5 uppercase tracking-[0.18em] text-[var(--pf-fg)]/75 transition-colors hover:text-[var(--pf-fg)]"
            >
              <span>Haut</span>
              <ArrowUp className="h-3.5 w-3.5 text-[var(--pf-accent)] transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
