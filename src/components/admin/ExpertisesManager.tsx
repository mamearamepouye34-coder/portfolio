import { useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import type { ExpertiseItem } from '../../data/portfolio';

interface ExpertisesManagerProps {
  onFeedback: (msg: string, isError?: boolean) => void;
}

export default function ExpertisesManager({ onFeedback }: ExpertisesManagerProps) {
  const { state, saveExpertise, deleteExpertise } = usePortfolio();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ id: '', title: '', tag: '', sortOrder: 1 });

  const openCreate = () => {
    setForm({
      id: '',
      title: '',
      tag: '',
      sortOrder: state.expertises.length + 1,
    });
    setEditing(true);
  };

  const openEdit = (item: ExpertiseItem) => {
    setForm({
      id: item.id,
      title: item.title,
      tag: item.tag,
      sortOrder: item.sortOrder,
    });
    setEditing(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      onFeedback('Le nom de la compétence est requis.', true);
      return;
    }
    setSaving(true);
    try {
      await saveExpertise({
        id: form.id || undefined,
        title: form.title.trim(),
        tag: form.tag.trim(),
        sortOrder: Number(form.sortOrder) || 1,
      });
      setEditing(false);
      onFeedback(form.id ? 'Compétence mise à jour.' : 'Compétence ajoutée.');
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Erreur lors de la sauvegarde.', true);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: ExpertiseItem) => {
    if (!window.confirm(`Supprimer la compétence « ${item.title} » ?`)) return;
    try {
      await deleteExpertise(item.id);
      onFeedback('Compétence supprimée.');
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Erreur lors de la suppression.', true);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight">
            Compétences &amp; Expertises
          </h2>
          <p className="mt-1 text-sm text-[var(--pf-muted)]">
            Gérez les domaines affichés en grande typographie dans la section Expertises.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--pf-fg)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--pf-bg)] transition-colors hover:bg-[var(--pf-accent)] hover:text-[var(--pf-accent-fg)]"
        >
          <Plus className="h-4 w-4" />
          <span>Ajouter une compétence</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="border border-[var(--pf-border)] bg-[var(--pf-bg)] p-6 sm:p-8"
        >
          <div className="mb-5 flex items-center justify-between border-b border-[var(--pf-border)] pb-3">
            <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold">
              {form.id ? 'Modifier la compétence' : 'Nouvelle compétence'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-full p-2 text-[var(--pf-muted)] hover:text-[var(--pf-fg)]"
              aria-label="Fermer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="md:col-span-1">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                Intitulé *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Ex: Direction artistique"
                className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
              />
            </div>

            <div className="md:col-span-1">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                Sous-titre / Domaine
              </label>
              <input
                type="text"
                value={form.tag}
                onChange={(e) => setForm({ ...form, tag: e.target.value })}
                placeholder="Ex: Éditorial & Print"
                className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                Ordre
              </label>
              <input
                type="number"
                min={1}
                value={form.sortOrder}
                onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
                className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="border border-[var(--pf-border)] px-5 py-2 text-xs font-medium uppercase tracking-[0.16em]"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-[var(--pf-accent)] px-6 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--pf-accent-fg)]"
            >
              {saving ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      )}

      <div className="divide-y divide-[var(--pf-border)] border border-[var(--pf-border)]">
        {state.expertises.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-[family-name:var(--font-heading)] text-xs font-bold tracking-[0.2em] text-[var(--pf-accent)]">
                {item.index}
              </span>
              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold">
                  {item.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                  {item.tag || 'Sans étiquette'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                type="button"
                onClick={() => openEdit(item)}
                className="inline-flex items-center gap-1.5 border border-[var(--pf-border)] px-3.5 py-2 text-xs font-medium transition-colors hover:border-[var(--pf-accent)] hover:bg-[var(--pf-accent)]/15"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Modifier</span>
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(item)}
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
