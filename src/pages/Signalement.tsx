import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  AlertOctagon,
  Upload,
  CheckCircle,
  Clock,
  Loader2,
  MapPin,
} from 'lucide-react';
import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';

const types = [
  { key: 'vente-suspecte', label: 'Vente suspecte', desc: 'Vente sans titre légal apparent ou conditions douteuses' },
  { key: 'document-douteux', label: 'Document douteux', desc: 'Document falsifié ou information incorrecte' },
  { key: 'occupation', label: 'Occupation signalée', desc: 'Occupation d\'un terrain sans droit apparent' },
  { key: 'conflit', label: 'Conflit foncier', desc: 'Litige ou conflit entre plusieurs parties' },
  { key: 'information-incorrecte', label: 'Information incorrecte', desc: 'Données erronées sur une parcelle' },
  { key: 'autre', label: 'Autre', desc: 'Toute autre anomalie non listée' },
];

type Step = 'form' | 'submitting' | 'confirmation';

const trackingStatuses = [
  { key: 'recu', label: 'Reçu', done: true },
  { key: 'en_cours', label: 'En cours de vérification', done: false },
  { key: 'complement', label: 'Informations complémentaires', done: false },
  { key: 'traite', label: 'Traité', done: false },
];

export default function Signalement() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('form');
  const [form, setForm] = useState({
    type: '',
    localisation: '',
    reference: '',
    description: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.type) e.type = 'Sélectionnez un type de signalement';
    if (!form.localisation) e.localisation = 'La localisation est requise';
    if (!form.description || form.description.length < 20)
      e.description = 'Décrivez le problème en au moins 20 caractères';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) {
      setErrors(e2);
      return;
    }
    setErrors({});
    setStep('submitting');
    setTimeout(() => setStep('confirmation'), 1800);
  };

  if (step === 'submitting') {
    return (
      <div className="min-h-screen bg-[var(--background)] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 size={32} className="animate-spin text-[var(--primary)]" />
          <p className="text-sm text-[var(--muted-foreground)]">Envoi du signalement en cours…</p>
        </div>
      </div>
    );
  }

  if (step === 'confirmation') {
    return (
      <div className="min-h-screen bg-[var(--background)]">
        <Header />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
          {/* Success */}
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-8 text-center mb-6">
            <div className="w-14 h-14 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={26} className="text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)] mb-2">
              Signalement enregistré
            </h2>
            <p className="text-sm text-[var(--muted-foreground)] mb-4">
              Votre signalement a bien été reçu et sera examiné par nos équipes.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--muted)] rounded-lg">
              <span className="text-xs text-[var(--muted-foreground)]">Numéro de suivi :</span>
              <span className="font-[family-name:var(--font-data)] text-sm font-semibold text-[var(--foreground)]">
                SF-2026-00482
              </span>
            </div>
          </div>

          {/* Tracking */}
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 mb-6">
            <p className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-widest mb-4 font-[family-name:var(--font-data)]">
              SUIVI DU SIGNALEMENT
            </p>

            <div className="relative">
              <div className="absolute left-4 top-4 bottom-4 w-px bg-[var(--border)]" />
              <div className="flex flex-col gap-5">
                {trackingStatuses.map((s, i) => (
                  <div key={s.key} className="flex items-center gap-4 pl-8 relative">
                    <div
                      className={`absolute left-0 w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                        s.done
                          ? 'bg-[var(--primary)] border-[var(--primary)] text-white'
                          : i === 1
                          ? 'bg-white border-[var(--accent)] text-[var(--accent)]'
                          : 'bg-white border-[var(--border)]'
                      }`}
                    >
                      {s.done ? (
                        <CheckCircle size={14} />
                      ) : i === 1 ? (
                        <Clock size={14} />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-[var(--border)]" />
                      )}
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${s.done || i === 1 ? 'text-[var(--foreground)]' : 'text-[var(--muted-foreground)]'}`}>
                        {s.label}
                      </p>
                      {s.done && (
                        <p className="text-xs text-[var(--muted-foreground)]">5 sept. 2026</p>
                      )}
                      {i === 1 && !s.done && (
                        <StatusBadge status="en_cours" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate('/espace-citoyen/signalements')}
              className="flex-1 px-4 py-3 bg-[var(--primary)] text-white text-sm font-semibold rounded-lg hover:bg-[#153828] transition-colors"
            >
              Suivre mon signalement
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-4 py-3 bg-[var(--card)] border border-[var(--border)] text-sm font-medium text-[var(--foreground)] rounded-lg hover:border-[var(--primary)]/40 transition-all"
            >
              Retour à l'accueil
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      <div className="bg-[var(--card)] border-b border-[var(--border)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
          <p className="text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-1 font-[family-name:var(--font-data)]">
            SIGNALEMENT
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
            Signaler une anomalie
          </h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-1">
            Vous avez constaté une situation anormale ? Signalez-la. Votre signalement sera examiné et vous recevrez un numéro de suivi.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors mb-6"
        >
          <ArrowLeft size={14} />
          Retour
        </button>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Type */}
          <div>
            <label className="block text-sm font-semibold text-[var(--foreground)] mb-3">
              Type de signalement <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {types.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, type: t.key }))}
                  className={`text-left p-4 rounded-lg border transition-all ${
                    form.type === t.key
                      ? 'border-[var(--primary)] bg-[var(--secondary)]'
                      : 'border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)]/40'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 mt-0.5 ${
                      form.type === t.key
                        ? 'border-[var(--primary)] bg-[var(--primary)]'
                        : 'border-[var(--border)]'
                    }`}>
                      {form.type === t.key && (
                        <div className="w-full h-full rounded-full bg-white scale-50" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[var(--foreground)]">{t.label}</p>
                      <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{t.desc}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            {errors.type && <p className="mt-2 text-xs text-red-600">{errors.type}</p>}
          </div>

          {/* Localisation */}
          <div>
            <label className="block text-sm font-semibold text-[var(--foreground)] mb-2">
              Localisation <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
              <input
                type="text"
                value={form.localisation}
                onChange={(e) => setForm((f) => ({ ...f, localisation: e.target.value }))}
                placeholder="Commune, quartier ou adresse du terrain concerné"
                className={`w-full pl-9 pr-4 py-3 text-sm bg-[var(--card)] rounded-lg border ${
                  errors.localisation ? 'border-red-400' : 'border-[var(--border)]'
                } text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30`}
              />
            </div>
            {errors.localisation && <p className="mt-1 text-xs text-red-600">{errors.localisation}</p>}
          </div>

          {/* Référence */}
          <div>
            <label className="block text-sm font-semibold text-[var(--foreground)] mb-2">
              Référence de parcelle{' '}
              <span className="text-xs font-normal text-[var(--muted-foreground)]">(facultatif)</span>
            </label>
            <input
              type="text"
              value={form.reference}
              onChange={(e) => setForm((f) => ({ ...f, reference: e.target.value }))}
              placeholder="Ex: SF-DKR-02458"
              className="w-full px-4 py-3 text-sm bg-[var(--card)] rounded-lg border border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] font-[family-name:var(--font-data)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-[var(--foreground)] mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={5}
              placeholder="Décrivez la situation constatée, les personnes impliquées si possible, et tout élément qui vous semble pertinent…"
              className={`w-full px-4 py-3 text-sm bg-[var(--card)] rounded-lg border ${
                errors.description ? 'border-red-400' : 'border-[var(--border)]'
              } text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 resize-none`}
            />
            <div className="flex items-center justify-between mt-1">
              {errors.description ? (
                <p className="text-xs text-red-600">{errors.description}</p>
              ) : (
                <p className="text-xs text-[var(--muted-foreground)]">Minimum 20 caractères</p>
              )}
              <p className="text-xs text-[var(--muted-foreground)]">{form.description.length} / 1000</p>
            </div>
          </div>

          {/* Upload */}
          <div>
            <label className="block text-sm font-semibold text-[var(--foreground)] mb-2">
              Pièces justificatives{' '}
              <span className="text-xs font-normal text-[var(--muted-foreground)]">(facultatif)</span>
            </label>
            <div className="border-2 border-dashed border-[var(--border)] rounded-lg p-6 text-center hover:border-[var(--primary)]/40 transition-colors cursor-pointer">
              <Upload size={20} className="mx-auto mb-2 text-[var(--muted-foreground)]" />
              <p className="text-sm text-[var(--muted-foreground)]">
                Déposez vos fichiers ici ou{' '}
                <span className="text-[var(--primary)] font-medium">parcourir</span>
              </p>
              <p className="text-xs text-[var(--muted-foreground)] mt-1">PDF, JPG, PNG — 5 Mo max par fichier</p>
            </div>
          </div>

          {/* Notice */}
          <div className="bg-[var(--muted)] border border-[var(--border)] rounded-lg p-4 flex gap-3">
            <AlertOctagon size={16} className="text-[var(--muted-foreground)] flex-shrink-0 mt-0.5" />
            <p className="text-sm text-[var(--muted-foreground)]">
              Votre signalement sera enregistré et examiné par nos équipes. Un numéro de suivi vous sera attribué.
              Les informations transmises sont traitées de manière confidentielle.
            </p>
          </div>

          {/* Submit */}
          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[var(--primary)] text-white text-sm font-semibold rounded-lg hover:bg-[#153828] transition-colors"
            >
              <AlertOctagon size={16} />
              Envoyer le signalement
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 py-3 bg-[var(--card)] border border-[var(--border)] text-sm font-medium text-[var(--foreground)] rounded-lg hover:border-[var(--primary)]/40 transition-all"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
