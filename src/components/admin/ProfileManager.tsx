import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { ExternalLink, FileText, Trash2, Upload } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

interface ProfileManagerProps {
  onFeedback: (msg: string, isError?: boolean) => void;
}

export default function ProfileManager({ onFeedback }: ProfileManagerProps) {
  const { state, updateSettings, uploadMedia } = usePortfolio();
  const [form, setForm] = useState(state.settings);
  const [marqueeText, setMarqueeText] = useState(state.settings.marqueeWords.join(' | '));
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingCv, setUploadingCv] = useState(false);

  useEffect(() => {
    setForm(state.settings);
    setMarqueeText(state.settings.marqueeWords.join(' | '));
  }, [state.settings]);

  const handlePortraitUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const url = await uploadMedia(file, 'portrait');
      setForm((prev) => ({ ...prev, portraitImage: url }));
      await updateSettings({ portraitImage: url });
      onFeedback('Photo de profil mise à jour.');
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Erreur lors du téléversement.', true);
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const handleCvUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCv(true);
    try {
      const url = await uploadMedia(file, 'cv');
      setForm((prev) => ({ ...prev, cvUrl: url }));
      await updateSettings({ cvUrl: url });
      onFeedback('CV importé et enregistré avec succès.');
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Erreur lors du téléversement du CV.', true);
    } finally {
      setUploadingCv(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const marqueeWords = marqueeText
        .split('|')
        .map((w) => w.trim())
        .filter(Boolean);
      await updateSettings({
        ...form,
        marqueeWords,
      });
      onFeedback('Profil et textes enregistrés.');
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Erreur lors de la sauvegarde.', true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight">
          Profil, Photo &amp; Textes
        </h2>
        <p className="mt-1 text-sm text-[var(--pf-muted)]">
          Modifiez votre photo de profil, vos coordonnées et les textes des sections.
        </p>
      </div>

      {/* Portrait uploader */}
      <div className="flex flex-col gap-6 border border-[var(--pf-border)] p-6 sm:flex-row sm:items-center">
        <div className="relative h-44 w-36 shrink-0 overflow-hidden border border-[var(--pf-border)] bg-[var(--pf-accent)]/15">
          {form.portraitImage ? (
            <img
              src={form.portraitImage}
              alt="Aperçu portrait"
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-[var(--pf-muted)]">
              Aucune photo
            </div>
          )}
        </div>

        <div className="flex-1 space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--pf-accent)]">
            Photo de profil
          </p>
          <p className="text-xs text-[var(--pf-muted)]">
            Importez une nouvelle photo depuis votre ordinateur ou collez un lien d&apos;image.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="inline-flex cursor-pointer items-center justify-center gap-2 bg-[var(--pf-fg)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--pf-bg)] transition-colors hover:bg-[var(--pf-accent)] hover:text-[var(--pf-accent-fg)]">
              <Upload className="h-3.5 w-3.5" />
              <span>{uploadingPhoto ? 'Envoi...' : 'Changer la photo'}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => void handlePortraitUpload(e)}
              />
            </label>
            <input
              type="text"
              value={form.portraitImage}
              onChange={(e) => setForm({ ...form, portraitImage: e.target.value })}
              placeholder="/images/portrait.jpg ou URL"
              className="flex-1 border border-[var(--pf-border)] bg-transparent px-3.5 py-2 text-xs focus:border-[var(--pf-accent)] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Identity & Texts */}
      {/* CV (PDF) uploader */}
      <div className="flex flex-col gap-5 border border-[var(--pf-border)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <FileText className="h-5 w-5 text-[var(--pf-accent)]" />
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--pf-accent)]">
                Curriculum Vitae (CV)
              </p>
              <p className="text-xs text-[var(--pf-muted)]">
                Importez votre CV au format PDF (ou collez un lien Google Drive / externe).
              </p>
            </div>
          </div>

          {form.cvUrl && (
            <div className="flex items-center gap-2">
              <a
                href={form.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[var(--pf-border)] px-3 py-1.5 text-xs font-medium hover:border-[var(--pf-accent)]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Aperçu</span>
              </a>
              <button
                type="button"
                onClick={async () => {
                  setForm((prev) => ({ ...prev, cvUrl: '' }));
                  await updateSettings({ cvUrl: '' });
                  onFeedback('CV retiré.');
                }}
                className="inline-flex items-center gap-1.5 border border-[var(--pf-border)] px-3 py-1.5 text-xs text-red-600 hover:border-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Retirer</span>
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="flex flex-col gap-3 sm:flex-row md:col-span-8">
            <label className="inline-flex cursor-pointer items-center justify-center gap-2 bg-[var(--pf-fg)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--pf-bg)] transition-colors hover:bg-[var(--pf-accent)] hover:text-[var(--pf-accent-fg)]">
              <Upload className="h-3.5 w-3.5" />
              <span>{uploadingCv ? 'Envoi...' : 'Importer un CV (PDF)'}</span>
              <input
                type="file"
                accept=".pdf,application/pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => void handleCvUpload(e)}
              />
            </label>
            <input
              type="text"
              value={form.cvUrl}
              onChange={(e) => setForm({ ...form, cvUrl: e.target.value })}
              placeholder="Lien du CV (rempli automatiquement après import)"
              className="flex-1 border border-[var(--pf-border)] bg-transparent px-3.5 py-2 text-xs focus:border-[var(--pf-accent)] focus:outline-none"
            />
          </div>

          <div className="md:col-span-4">
            <input
              type="text"
              value={form.cvLabel}
              onChange={(e) => setForm({ ...form, cvLabel: e.target.value })}
              placeholder="Libellé du bouton (ex: Télécharger mon CV)"
              className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-xs focus:border-[var(--pf-accent)] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Identity & Texts */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
            Prénom
          </label>
          <input
            type="text"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
            Nom
          </label>
          <input
            type="text"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
            Statut / Titre
          </label>
          <input
            type="text"
            value={form.roleLabel}
            onChange={(e) => setForm({ ...form, roleLabel: e.target.value })}
            className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
            E-mail de contact
          </label>
          <input
            type="email"
            value={form.contactEmail}
            onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
            className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
            Phrase de présentation (Hero)
          </label>
          <textarea
            rows={2}
            value={form.heroHeadline}
            onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
            className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
            Mots du bandeau défilant (séparés par |)
          </label>
          <input
            type="text"
            value={marqueeText}
            onChange={(e) => setMarqueeText(e.target.value)}
            className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
            Grande phrase À propos (animée au scroll)
          </label>
          <textarea
            rows={2}
            value={form.aboutStatement}
            onChange={(e) => setForm({ ...form, aboutStatement: e.target.value })}
            className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
            Paragraphe À propos 1
          </label>
          <textarea
            rows={2}
            value={form.bioParagraphs[0] ?? ''}
            onChange={(e) =>
              setForm({
                ...form,
                bioParagraphs: [e.target.value, form.bioParagraphs[1] ?? ''],
              })
            }
            className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
            Paragraphe À propos 2
          </label>
          <textarea
            rows={2}
            value={form.bioParagraphs[1] ?? ''}
            onChange={(e) =>
              setForm({
                ...form,
                bioParagraphs: [form.bioParagraphs[0] ?? '', e.target.value],
              })
            }
            className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
            Phrase immersive (section colorée)
          </label>
          <input
            type="text"
            value={form.statementQuote}
            onChange={(e) => setForm({ ...form, statementQuote: e.target.value })}
            className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
            Phrase d&apos;accroche Contact
          </label>
          <input
            type="text"
            value={form.contactHeadline}
            onChange={(e) => setForm({ ...form, contactHeadline: e.target.value })}
            className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
          />
        </div>
      </div>

      {/* Social Links */}
      <div className="space-y-3 border-t border-[var(--pf-border)] pt-6">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--pf-muted)]">
          Réseaux professionnels
        </p>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {form.socials.map((social, idx) => (
            <div key={idx} className="space-y-2 border border-[var(--pf-border)] p-3.5">
              <input
                type="text"
                value={social.label}
                onChange={(e) => {
                  const next = [...form.socials];
                  next[idx] = { ...next[idx], label: e.target.value };
                  setForm({ ...form, socials: next });
                }}
                placeholder="Nom du réseau"
                className="w-full border-b border-[var(--pf-border)] bg-transparent pb-1.5 text-xs font-semibold uppercase tracking-wider focus:border-[var(--pf-accent)] focus:outline-none"
              />
              <input
                type="url"
                value={social.url}
                onChange={(e) => {
                  const next = [...form.socials];
                  next[idx] = { ...next[idx], url: e.target.value };
                  setForm({ ...form, socials: next });
                }}
                placeholder="https://..."
                className="w-full bg-transparent text-xs text-[var(--pf-muted)] focus:outline-none"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="bg-[var(--pf-accent)] px-8 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--pf-accent-fg)] transition-opacity disabled:opacity-60"
        >
          {saving ? 'Enregistrement...' : 'Enregistrer le profil'}
        </button>
      </div>
    </form>
  );
}
