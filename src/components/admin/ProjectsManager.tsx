import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import type { ProjectItem } from '../../data/portfolio';

interface ProjectsManagerProps {
  onFeedback: (msg: string, isError?: boolean) => void;
}

const EMPTY_FORM = {
  id: '',
  sortOrder: 1,
  title: '',
  category: '',
  shortDescription: '',
  image: '',
  aspect: 'landscape' as 'landscape' | 'portrait' | 'square',
  gallery: ['', ''],
  editorialNote: '',
  context: '',
  deliverablesText: '',
};

export default function ProjectsManager({ onFeedback }: ProjectsManagerProps) {
  const { state, saveProject, deleteProject, uploadMedia } = usePortfolio();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const openCreate = () => {
    setForm({
      ...EMPTY_FORM,
      sortOrder: state.projects.length + 1,
    });
    setEditing(true);
  };

  const openEdit = (project: ProjectItem) => {
    setForm({
      id: project.id,
      sortOrder: project.sortOrder,
      title: project.title,
      category: project.category,
      shortDescription: project.shortDescription,
      image: project.image,
      aspect: project.aspect,
      gallery: project.gallery.length > 0 ? [...project.gallery] : ['', ''],
      editorialNote: project.editorialNote,
      context: project.meta.context,
      deliverablesText: project.meta.deliverables.join(', '),
    });
    setEditing(true);
  };

  const handleImageUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    target: 'main' | number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const key = target === 'main' ? 'main' : `gallery-${target}`;
    setUploadingField(key);
    try {
      const url = await uploadMedia(file, 'projects');
      if (target === 'main') {
        setForm((prev) => ({ ...prev, image: url }));
      } else {
        setForm((prev) => {
          const next = [...prev.gallery];
          next[target] = url;
          return { ...prev, gallery: next };
        });
      }
      onFeedback('Image chargée avec succès.');
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Erreur lors du téléversement.', true);
    } finally {
      setUploadingField(null);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.category.trim()) {
      onFeedback('Le titre et la catégorie sont requis.', true);
      return;
    }

    setSaving(true);
    try {
      const slugId =
        form.id ||
        `${form.title
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

      await saveProject({
        id: slugId,
        sortOrder: Number(form.sortOrder) || 1,
        title: form.title.trim(),
        category: form.category.trim(),
        shortDescription: form.shortDescription.trim(),
        image: form.image.trim(),
        aspect: form.aspect,
        gallery: form.gallery.map((g) => g.trim()),
        editorialNote: form.editorialNote.trim(),
        meta: {
          context: form.context.trim(),
          deliverables: form.deliverablesText
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
        },
      });
      setEditing(false);
      onFeedback(form.id ? 'Projet mis à jour.' : 'Nouveau projet ajouté.');
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Erreur lors de la sauvegarde.', true);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project: ProjectItem) => {
    if (!window.confirm(`Supprimer le projet « ${project.title} » ?`)) return;
    try {
      await deleteProject(project.id);
      onFeedback('Projet supprimé.');
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Erreur lors de la suppression.', true);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight">
            Projets sélectionnés
          </h2>
          <p className="mt-1 text-sm text-[var(--pf-muted)]">
            Ajoutez, modifiez ou supprimez vos réalisations et leurs visuels.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--pf-fg)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--pf-bg)] transition-colors hover:bg-[var(--pf-accent)] hover:text-[var(--pf-accent-fg)]"
        >
          <Plus className="h-4 w-4" />
          <span>Ajouter un projet</span>
        </button>
      </div>

      {/* Form drawer / panel */}
      {editing && (
        <form
          onSubmit={handleSubmit}
          className="border border-[var(--pf-border)] bg-[var(--pf-bg)] p-6 shadow-sm sm:p-8"
        >
          <div className="mb-6 flex items-center justify-between border-b border-[var(--pf-border)] pb-4">
            <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold">
              {form.id ? `Modifier « ${form.title} »` : 'Nouveau projet'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-full p-2 text-[var(--pf-muted)] hover:bg-[var(--pf-fg)]/5 hover:text-[var(--pf-fg)]"
              aria-label="Fermer le formulaire"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                Titre du projet *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Ex: Pharma+"
                className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                Catégorie *
              </label>
              <input
                type="text"
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="Ex: Identité visuelle & Projet digital"
                className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                Description courte
              </label>
              <input
                type="text"
                value={form.shortDescription}
                onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                placeholder="Résumé en une phrase affiché dans la galerie"
                className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                Format éditorial
              </label>
              <select
                value={form.aspect}
                onChange={(e) =>
                  setForm({
                    ...form,
                    aspect: e.target.value as 'landscape' | 'portrait' | 'square',
                  })
                }
                className="w-full border border-[var(--pf-border)] bg-[var(--pf-bg)] px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
              >
                <option value="landscape">Paysage large (16:11)</option>
                <option value="portrait">Portrait éditorial (4:5)</option>
                <option value="square">Carré (1:1)</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                Ordre d&apos;affichage
              </label>
              <input
                type="number"
                min={1}
                value={form.sortOrder}
                onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
                className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
              />
            </div>

            {/* Main visual upload */}
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                Image principale
              </label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="URL de l'image ou utilisez le bouton Téléverser"
                  className="flex-1 border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
                />
                <label className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[var(--pf-border)] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors hover:border-[var(--pf-accent)] hover:bg-[var(--pf-accent)]/15">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploadingField === 'main' ? 'Envoi...' : 'Téléverser'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleImageUpload(e, 'main')}
                  />
                </label>
                {form.image && (
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, image: '' })}
                    className="border border-[var(--pf-border)] px-3 py-2.5 text-xs text-[var(--pf-muted)] hover:text-red-600"
                  >
                    Retirer
                  </button>
                )}
              </div>
              {form.image && (
                <img
                  src={form.image}
                  alt="Aperçu projet"
                  className="mt-3 h-36 w-56 border border-[var(--pf-border)] object-cover"
                />
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                Contexte
              </label>
              <input
                type="text"
                value={form.context}
                onChange={(e) => setForm({ ...form, context: e.target.value })}
                placeholder="Ex: Domaine de la santé"
                className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                Livrables (séparés par des virgules)
              </label>
              <input
                type="text"
                value={form.deliverablesText}
                onChange={(e) => setForm({ ...form, deliverablesText: e.target.value })}
                placeholder="Identité visuelle, Charte graphique, UI Design"
                className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                Note éditoriale (affichée à l&apos;ouverture du projet)
              </label>
              <textarea
                rows={3}
                value={form.editorialNote}
                onChange={(e) => setForm({ ...form, editorialNote: e.target.value })}
                className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
              />
            </div>

            {/* Secondary gallery visuals */}
            {form.gallery.map((gUrl, idx) => (
              <div key={idx}>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                  Visuel galerie {idx + 1}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={gUrl}
                    onChange={(e) => {
                      const next = [...form.gallery];
                      next[idx] = e.target.value;
                      setForm({ ...form, gallery: next });
                    }}
                    placeholder="URL ou téléversement"
                    className="flex-1 border border-[var(--pf-border)] bg-transparent px-3 py-2 text-xs focus:border-[var(--pf-accent)] focus:outline-none"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--pf-border)] px-3 py-2 text-xs hover:border-[var(--pf-accent)]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{uploadingField === `gallery-${idx}` ? '...' : 'Importer'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => void handleImageUpload(e, idx)}
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end gap-3 border-t border-[var(--pf-border)] pt-5">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="border border-[var(--pf-border)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em]"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-[var(--pf-accent)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--pf-accent-fg)] transition-opacity disabled:opacity-60"
            >
              {saving ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      )}

      {/* Project list */}
      <div className="divide-y divide-[var(--pf-border)] border border-[var(--pf-border)]">
        {state.projects.map((project) => (
          <div
            key={project.id}
            className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-4">
              <div className="h-16 w-24 shrink-0 overflow-hidden border border-[var(--pf-border)] bg-[var(--pf-accent)]/15">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[10px] uppercase tracking-widest text-[var(--pf-muted)]">
                    {project.index}
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[var(--pf-muted)]">
                  <span className="font-bold text-[var(--pf-accent)]">{project.index}</span>
                  <span>&bull;</span>
                  <span>{project.category}</span>
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold">
                  {project.title}
                </h3>
                <p className="line-clamp-1 text-xs text-[var(--pf-muted)]">
                  {project.shortDescription}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                type="button"
                onClick={() => openEdit(project)}
                className="inline-flex items-center gap-1.5 border border-[var(--pf-border)] px-3.5 py-2 text-xs font-medium transition-colors hover:border-[var(--pf-accent)] hover:bg-[var(--pf-accent)]/15"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Modifier</span>
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(project)}
                className="inline-flex items-center gap-1.5 border border-[var(--pf-border)] px-3.5 py-2 text-xs font-medium text-red-600 transition-colors hover:border-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Supprimer</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
