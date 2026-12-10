import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  CheckCircle,
  Circle,
  FileText,
  Building2,
  ExternalLink,
  Info,
} from 'lucide-react';
import Header from '../components/Header';

const guide = {
  title: 'Acheter un terrain au Sénégal',
  duree: '2 à 6 mois',
  difficulte: 'Complexe',
  desc: 'Acquérir un terrain au Sénégal nécessite plusieurs étapes de vérification et des démarches administratives précises. Ce guide vous présente le parcours recommandé pour sécuriser votre acquisition.',
  disclaimer:
    'Ce guide est fourni à titre informatif. Les délais et procédures peuvent varier selon les communes et administrations. Consultez un notaire ou un professionnel du droit foncier pour toute démarche officielle.',
  etapes: [
    {
      num: 1,
      titre: 'Identifier le terrain',
      desc: 'Repérez le terrain souhaité et obtenez sa référence cadastrale. Consultez les informations disponibles sur Sen Foncier.',
      statut: 'done',
      duree: '1 à 4 semaines',
      docs: [],
      admin: [],
    },
    {
      num: 2,
      titre: 'Vérifier les informations disponibles',
      desc: 'Consultez les données cadastrales, vérifiez l\'absence de signalements actifs et évaluez la complétude des informations disponibles.',
      statut: 'done',
      duree: '1 semaine',
      docs: ['Référence de parcelle', 'Extrait de plan cadastral'],
      admin: ['Direction du Cadastre', 'Sen Foncier'],
    },
    {
      num: 3,
      titre: 'Vérifier les documents officiels',
      desc: 'Demandez et vérifiez le titre foncier auprès de la Direction des Domaines. Confirmez l\'identité du vendeur et son droit à céder le terrain.',
      statut: 'current',
      duree: '2 à 6 semaines',
      docs: ['Titre foncier', 'Certificat de propriété', 'Pièces d\'identité du vendeur'],
      admin: ['Direction des Domaines et du Patrimoine de l\'État'],
    },
    {
      num: 4,
      titre: 'Se rapprocher de l\'administration compétente',
      desc: 'Contactez la Mairie et la Direction de l\'Urbanisme pour vérifier la classification de la zone et les restrictions éventuelles.',
      statut: 'pending',
      duree: '2 à 4 semaines',
      docs: ['Plan d\'urbanisme', 'Règlement de zone'],
      admin: ['Mairie compétente', 'Direction de l\'Urbanisme'],
    },
    {
      num: 5,
      titre: 'Effectuer les démarches auprès du notaire',
      desc: 'Faites rédiger et authentifier l\'acte de vente par un notaire inscrit au tableau de l\'Ordre national des Notaires du Sénégal.',
      statut: 'pending',
      duree: '2 à 8 semaines',
      docs: ['Acte de vente', 'Pièces d\'identité des parties', 'Titre foncier'],
      admin: ['Notaire'],
    },
    {
      num: 6,
      titre: 'Finaliser et transcription',
      desc: 'Procédez au paiement des droits de mutation et à la transcription du titre foncier à votre nom à la Conservation foncière.',
      statut: 'pending',
      duree: '4 à 8 semaines',
      docs: ['Acte notarié', 'Quittance de paiement des droits'],
      admin: ['Conservation Foncière', 'Direction Générale des Impôts et Domaines'],
    },
  ],
  docs: [
    'Titre foncier',
    'Plan de masse',
    'Certificat de propriété',
    'Acte de vente notarié',
    'Pièces d\'identité des parties',
    'Quittance de paiement des droits de mutation',
  ],
};

export default function DemarcheDetail() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-[var(--card)] border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
          <button onClick={() => navigate('/')} className="hover:text-[var(--foreground)] transition-colors">Accueil</button>
          <span>/</span>
          <button onClick={() => navigate('/demarches')} className="hover:text-[var(--foreground)] transition-colors">Démarches</button>
          <span>/</span>
          <span className="text-[var(--foreground)]">{guide.title}</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <button
          onClick={() => navigate('/demarches')}
          className="flex items-center gap-1.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors mb-6"
        >
          <ArrowLeft size={14} />
          Tous les guides
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-red-50 text-red-700 border-red-200">
                  {guide.difficulte}
                </span>
                <span className="flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
                  <Clock size={11} />
                  {guide.duree}
                </span>
                <span className="text-xs text-[var(--muted-foreground)]">
                  {guide.etapes.length} étapes
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)] mb-3">
                {guide.title}
              </h1>
              <p className="text-[var(--muted-foreground)] leading-relaxed">{guide.desc}</p>
            </div>

            {/* Disclaimer */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 flex gap-3">
              <Info size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800 leading-relaxed">{guide.disclaimer}</p>
            </div>

            {/* Steps timeline */}
            <div className="relative">
              <div className="absolute left-5 top-0 bottom-0 w-px bg-[var(--border)]" />
              <div className="flex flex-col gap-6">
                {guide.etapes.map((etape) => (
                  <div key={etape.num} className="relative pl-14">
                    {/* Step indicator */}
                    <div
                      className={`absolute left-0 top-0 w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                        etape.statut === 'done'
                          ? 'bg-[var(--primary)] border-[var(--primary)] text-white'
                          : etape.statut === 'current'
                          ? 'bg-white border-[var(--accent)] text-[var(--accent)]'
                          : 'bg-white border-[var(--border)] text-[var(--muted-foreground)]'
                      }`}
                    >
                      {etape.statut === 'done' ? (
                        <CheckCircle size={18} />
                      ) : etape.statut === 'current' ? (
                        <span className="text-sm font-bold font-[family-name:var(--font-data)]">{etape.num}</span>
                      ) : (
                        <Circle size={18} />
                      )}
                    </div>

                    <div className={`bg-[var(--card)] border rounded-lg p-5 ${
                      etape.statut === 'current' ? 'border-[var(--accent)]/40 shadow-sm' : 'border-[var(--border)]'
                    }`}>
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h3 className="font-semibold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
                          {etape.num}. {etape.titre}
                        </h3>
                        <span className="flex items-center gap-1 text-xs text-[var(--muted-foreground)] flex-shrink-0">
                          <Clock size={11} />
                          {etape.duree}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-3">{etape.desc}</p>

                      {etape.docs.length > 0 && (
                        <div className="mb-2">
                          <p className="text-[10px] font-semibold text-[var(--muted-foreground)] uppercase tracking-wide mb-1.5 font-[family-name:var(--font-data)]">
                            DOCUMENTS
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {etape.docs.map((d) => (
                              <span key={d} className="flex items-center gap-1 text-xs px-2 py-0.5 bg-[var(--muted)] rounded border border-[var(--border)] text-[var(--foreground)]">
                                <FileText size={10} />
                                {d}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {etape.admin.length > 0 && (
                        <div>
                          <p className="text-[10px] font-semibold text-[var(--muted-foreground)] uppercase tracking-wide mb-1.5 font-[family-name:var(--font-data)]">
                            ADMINISTRATIONS
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {etape.admin.map((a) => (
                              <span key={a} className="flex items-center gap-1 text-xs px-2 py-0.5 bg-[var(--secondary)] rounded border border-[var(--secondary)] text-[var(--primary)]">
                                <Building2 size={10} />
                                {a}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-4">
            {/* Quick summary */}
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-5">
              <p className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-widest mb-3 font-[family-name:var(--font-data)]">
                RÉCAPITULATIF
              </p>
              <div className="flex flex-col gap-3">
                <div>
                  <p className="text-xs text-[var(--muted-foreground)] mb-0.5">Durée estimée</p>
                  <p className="text-sm font-semibold text-[var(--foreground)]">{guide.duree}</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--muted-foreground)] mb-0.5">Niveau</p>
                  <p className="text-sm font-semibold text-red-700">{guide.difficulte}</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--muted-foreground)] mb-0.5">Nombre d'étapes</p>
                  <p className="text-sm font-semibold text-[var(--foreground)]">{guide.etapes.length} étapes</p>
                </div>
              </div>
            </div>

            {/* Documents list */}
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-5">
              <p className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-widest mb-3 font-[family-name:var(--font-data)]">
                DOCUMENTS NÉCESSAIRES
              </p>
              <div className="flex flex-col gap-2">
                {guide.docs.map((d) => (
                  <div key={d} className="flex items-center gap-2 text-sm">
                    <FileText size={12} className="text-[var(--muted-foreground)] flex-shrink-0" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => navigate('/verifier')}
              className="flex items-center gap-2 w-full px-4 py-3 bg-[var(--primary)] text-white text-sm font-semibold rounded-lg hover:bg-[#153828] transition-colors justify-center"
            >
              <ExternalLink size={14} />
              Vérifier un terrain
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
