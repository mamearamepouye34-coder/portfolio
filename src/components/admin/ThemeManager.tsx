import { useEffect, useState } from 'react';
import { Check, Palette, Type } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import {
  COLOR_PALETTES,
  FONT_OPTIONS,
  getContrastForeground,
  type ColorPalette,
} from '../../data/themes';

interface ThemeManagerProps {
  onFeedback: (msg: string, isError?: boolean) => void;
}

export default function ThemeManager({ onFeedback }: ThemeManagerProps) {
  const { state, updateSettings } = usePortfolio();
  const { settings } = state;
  const [saving, setSaving] = useState(false);

  const [customBg, setCustomBg] = useState(settings.colorBg);
  const [customFg, setCustomFg] = useState(settings.colorFg);
  const [customAccent, setCustomAccent] = useState(settings.colorAccent);

  useEffect(() => {
    setCustomBg(settings.colorBg);
    setCustomFg(settings.colorFg);
    setCustomAccent(settings.colorAccent);
  }, [settings.colorBg, settings.colorFg, settings.colorAccent]);

  const applyPalette = async (palette: ColorPalette) => {
    setSaving(true);
    try {
      await updateSettings({
        paletteId: palette.id,
        colorBg: palette.bg,
        colorFg: palette.fg,
        colorAccent: palette.accent,
      });
      onFeedback(`Palette « ${palette.name} » appliquée.`);
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Erreur lors du changement.', true);
    } finally {
      setSaving(false);
    }
  };

  const applyCustomColors = async () => {
    setSaving(true);
    try {
      await updateSettings({
        paletteId: 'personnalisee',
        colorBg: customBg,
        colorFg: customFg,
        colorAccent: customAccent,
      });
      onFeedback('Palette personnalisée enregistrée.');
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Erreur lors du changement.', true);
    } finally {
      setSaving(false);
    }
  };

  const applyFont = async (fontName: string, target: 'both' | 'heading' | 'body') => {
    setSaving(true);
    try {
      if (target === 'both') {
        await updateSettings({ fontHeading: fontName, fontBody: fontName });
      } else if (target === 'heading') {
        await updateSettings({ fontHeading: fontName });
      } else {
        await updateSettings({ fontBody: fontName });
      }
      onFeedback(`Police « ${fontName} » appliquée.`);
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Erreur lors du changement.', true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-12">
      {/* Palettes de couleurs */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <Palette className="h-5 w-5 text-[var(--pf-accent)]" />
          <div>
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight">
              Palettes de couleurs
            </h2>
            <p className="text-sm text-[var(--pf-muted)]">
              Choisissez une direction artistique ou composez vos propres couleurs.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COLOR_PALETTES.map((palette) => {
            const active = settings.paletteId === palette.id;
            return (
              <button
                key={palette.id}
                type="button"
                disabled={saving}
                onClick={() => void applyPalette(palette)}
                className={`group relative flex flex-col justify-between border p-5 text-left transition-all ${
                  active
                    ? 'border-[var(--pf-accent)] ring-1 ring-[var(--pf-accent)]'
                    : 'border-[var(--pf-border)] hover:border-[var(--pf-fg)]/40'
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-7 w-7 rounded-full border border-black/15"
                      style={{ backgroundColor: palette.bg }}
                      title={`Fond ${palette.bg}`}
                    />
                    <span
                      className="h-7 w-7 rounded-full border border-black/15"
                      style={{ backgroundColor: palette.fg }}
                      title={`Texte ${palette.fg}`}
                    />
                    <span
                      className="h-7 w-7 rounded-full border border-black/15"
                      style={{ backgroundColor: palette.accent }}
                      title={`Accent ${palette.accent}`}
                    />
                  </div>
                  {active && (
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--pf-accent)] text-[var(--pf-accent-fg)]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>

                <div>
                  <p className="font-[family-name:var(--font-heading)] text-base font-bold">
                    {palette.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--pf-muted)]">
                    {palette.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Custom color pickers + live mini preview */}
        <div className="grid grid-cols-1 gap-6 border border-[var(--pf-border)] p-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--pf-muted)]">
              Palette sur-mesure
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs text-[var(--pf-muted)]">
                  Fond principal
                </label>
                <div className="flex items-center gap-2 border border-[var(--pf-border)] p-2">
                  <input
                    type="color"
                    value={customBg}
                    onChange={(e) => setCustomBg(e.target.value)}
                    className="h-8 w-10 cursor-pointer border-0 bg-transparent p-0"
                  />
                  <input
                    type="text"
                    value={customBg}
                    onChange={(e) => setCustomBg(e.target.value)}
                    className="w-full bg-transparent text-xs uppercase focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[var(--pf-muted)]">
                  Textes &amp; contrastes
                </label>
                <div className="flex items-center gap-2 border border-[var(--pf-border)] p-2">
                  <input
                    type="color"
                    value={customFg}
                    onChange={(e) => setCustomFg(e.target.value)}
                    className="h-8 w-10 cursor-pointer border-0 bg-transparent p-0"
                  />
                  <input
                    type="text"
                    value={customFg}
                    onChange={(e) => setCustomFg(e.target.value)}
                    className="w-full bg-transparent text-xs uppercase focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[var(--pf-muted)]">
                  Couleur principale (Accent)
                </label>
                <div className="flex items-center gap-2 border border-[var(--pf-border)] p-2">
                  <input
                    type="color"
                    value={customAccent}
                    onChange={(e) => setCustomAccent(e.target.value)}
                    className="h-8 w-10 cursor-pointer border-0 bg-transparent p-0"
                  />
                  <input
                    type="text"
                    value={customAccent}
                    onChange={(e) => setCustomAccent(e.target.value)}
                    className="w-full bg-transparent text-xs uppercase focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={saving}
              onClick={() => void applyCustomColors()}
              className="bg-[var(--pf-fg)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--pf-bg)] transition-colors hover:bg-[var(--pf-accent)] hover:text-[var(--pf-accent-fg)]"
            >
              Appliquer ces couleurs
            </button>
          </div>

          {/* Live mini preview card */}
          <div
            className="flex flex-col justify-between border border-[var(--pf-border)] p-5 lg:col-span-5"
            style={{ backgroundColor: customBg, color: customFg }}
          >
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em]">
              <span>Aperçu en direct</span>
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: customAccent }}
              />
            </div>
            <div className="my-4">
              <p className="font-[family-name:var(--font-heading)] text-xl font-extrabold uppercase">
                {settings.firstName} {settings.lastName}
                <span style={{ color: customAccent }}>.</span>
              </p>
              <p className="mt-1 text-xs opacity-75">
                Design graphique &bull; Expériences visuelles
              </p>
            </div>
            <div
              className="px-3 py-2 text-xs font-semibold"
              style={{
                backgroundColor: customAccent,
                color: getContrastForeground(customAccent),
              }}
            >
              Je transforme les idées en expériences visuelles.
            </div>
          </div>
        </div>
      </section>

      {/* Polices d'écriture */}
      <section className="space-y-6 border-t border-[var(--pf-border)] pt-10">
        <div className="flex items-center gap-3">
          <Type className="h-5 w-5 text-[var(--pf-accent)]" />
          <div>
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight">
              Polices d&apos;écriture
            </h2>
            <p className="text-sm text-[var(--pf-muted)]">
              Actuellement : Titres en <strong>{settings.fontHeading}</strong> &bull; Textes en{' '}
              <strong>{settings.fontBody}</strong>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {FONT_OPTIONS.map((font) => {
            const isHeading = settings.fontHeading === font.name;
            const isBody = settings.fontBody === font.name;
            return (
              <div
                key={font.name}
                className={`flex flex-col justify-between border p-5 transition-colors ${
                  isHeading || isBody
                    ? 'border-[var(--pf-accent)]'
                    : 'border-[var(--pf-border)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--pf-muted)]">
                      {font.category}
                    </span>
                    <div className="flex gap-1.5">
                      {isHeading && (
                        <span className="bg-[var(--pf-accent)] px-2 py-0.5 text-[10px] font-bold uppercase text-[var(--pf-accent-fg)]">
                          Titres
                        </span>
                      )}
                      {isBody && (
                        <span className="bg-[var(--pf-fg)] px-2 py-0.5 text-[10px] font-bold uppercase text-[var(--pf-bg)]">
                          Textes
                        </span>
                      )}
                    </div>
                  </div>

                  <p
                    className="mt-3 text-2xl font-bold tracking-tight"
                    style={{ fontFamily: `'${font.name}', sans-serif` }}
                  >
                    {font.name}
                  </p>
                  <p
                    className="mt-1 text-xs text-[var(--pf-muted)]"
                    style={{ fontFamily: `'${font.name}', sans-serif` }}
                  >
                    {font.previewText}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--pf-border)] pt-4">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void applyFont(font.name, 'both')}
                    className="bg-[var(--pf-fg)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--pf-bg)] transition-colors hover:bg-[var(--pf-accent)] hover:text-[var(--pf-accent-fg)]"
                  >
                    Tout le site
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void applyFont(font.name, 'heading')}
                    className="border border-[var(--pf-border)] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] hover:border-[var(--pf-accent)]"
                  >
                    Titres seuls
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void applyFont(font.name, 'body')}
                    className="border border-[var(--pf-border)] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] hover:border-[var(--pf-accent)]"
                  >
                    Textes seuls
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
