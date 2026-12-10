import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  ChevronRight,
  Clock,
  BookOpen,
  ShieldCheck,
  FileText,
  Building2,
  Landmark,
  Scale,
} from 'lucide-react';
import Header from '../components/Header';

const categories = [
  { key: 'all', label: 'Tous' },
  { key: 'achat', label: 'Acheter un terrain' },
  { key: 'verification', label: 'Vérifier un terrain' },
  { key: 'construire', label: 'Construire' },
  { key: 'documents', label: 'Documents' },
  { key: 'administratif', label: 'Formalités administratives' },
  { key: 'securiser', label: 'Sécuriser une transaction' },
];

const guides = [
  {
    id: 'acheter-terrain',
    cat: 'achat',
    icon: <Landmark size={20} />,
    title: 'Acheter un terrain au Sénégal',
    desc: 'Toutes les étapes essentielles pour sécuriser l\'achat d\'un terrain : vérification, documents, démarches administratives.',
    duree: '2 à 6 mois',
    difficulte: 'Complexe',
    docs: ['Titre foncier', 'Plan de masse', 'Certificat de propriété', 'Acte de vente notarié'],
    etapes: 6,
  },
  {
    id: 'verifier-terrain',
    cat: 'verification',
    icon: <ShieldCheck size={20} />,
    title: 'Vérifier les informations d\'un terrain',
    desc: 'Comment consulter les informations cadastrales disponibles et identifier les documents à vérifier.',
    duree: '1 à 4 semaines',
    difficulte: 'Modéré',
    docs: ['Référence cadastrale', 'Extrait de plan'],
    etapes: 4,
  },
  {
    id: 'permis-construire',
    cat: 'construire',
    icon: <Building2 size={20} />,
    title: 'Obtenir un permis de construire',
    desc: 'Démarche pour l\'obtention du permis de construire auprès de la Direction de l\'Urbanisme.',
    duree: '3 à 8 mois',
    difficulte: 'Complexe',
    docs: ['Plan d\'architecture', 'Titre foncier', 'Étude de sol'],
    etapes: 5,
  },
  {
    id: 'titre-foncier',
    cat: 'documents',
    icon: <FileText size={20} />,
    title: 'Obtenir un titre foncier',
    desc: 'Procédure pour la délivrance ou la transcription d\'un titre foncier à la Direction des Domaines.',
    duree: '1 à 3 mois',
    difficulte: 'Modéré',
    docs: ['Demande écrite', 'Plan cadastral', 'Justificatif de propriété'],
    etapes: 4,
  },
  {
    id: 'contrat-vente',
    cat: 'securiser',
    icon: <Scale size={20} />,
    title: 'Sécuriser une transaction foncière',
    desc: 'Comment rédiger et authentifier un acte de vente avec un notaire pour sécuriser votre transaction.',
    duree: '2 à 8 semaines',
    difficulte: 'Modéré',
    docs: ['Acte de vente', 'Pièces d\'identité des parties', 'Titre foncier'],
    etapes: 3,
  },
  {
    id: 'bornage',
    cat: 'administratif',
    icon: <BookOpen size={20} />,
    title: 'Demander un bornage cadastral',
    desc: 'Procédure pour délimiter officiellement une parcelle via le service du Cadastre.',
    duree: '1 à 3 mois',
    difficulte: 'Accessible',
    docs: ['Demande au cadastre', 'Plan de situation'],
    etapes: 3,
  },
];

const diffColors: Record<string, string> = {
  Accessible: 'bg-green-50 text-green-700 border-green-200',
  Modéré: 'bg-amber-50 text-amber-700 border-amber-200',
  Complexe: 'bg-red-50 text-red-700 border-red-200',
};

export default function Demarches() {
  const navigate = useNavigate();
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = guides.filter((g) => {
    const matchCat = cat === 'all' || g.cat === cat;
    const matchQ = g.title.toLowerCase().includes(query.toLowerCase()) || g.desc.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      {/* Header */}
      <div className="bg-[var(--card)] border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <p className="text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-1 font-[family-name:var(--font-data)]">
            GUIDE PRATIQUE
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)] mb-1">
            Guide des démarches foncières
          </h1>
          <p className="text-sm text-[var(--muted-foreground)] max-w-xl">
            Comprendre les étapes, les documents nécessaires et les administrations à contacter pour chaque démarche.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Search */}
        <div className="relative mb-6">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une démarche…"
            className="w-full pl-9 pr-4 py-3 text-sm bg-[var(--card)] rounded-lg border border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
          />
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setCat(c.key)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                cat === c.key
                  ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] hover:border-[var(--primary)]/40 hover:text-[var(--foreground)]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((g) => (
            <button
              key={g.id}
              onClick={() => navigate(`/demarches/${g.id}`)}
              className="group text-left bg-[var(--card)] border border-[var(--border)] rounded-lg p-5 hover:border-[var(--primary)]/40 hover:shadow-sm transition-all flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-[var(--secondary)] flex items-center justify-center text-[var(--primary)] flex-shrink-0">
                  {g.icon}
                </div>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${diffColors[g.difficulte]}`}>
                  {g.difficulte}
                </span>
              </div>

              <h3 className="font-semibold text-[var(--foreground)] mb-1.5 font-[family-name:var(--font-heading)] leading-snug">
                {g.title}
              </h3>
              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-4 flex-1">{g.desc}</p>

              {/* Meta */}
              <div className="flex items-center gap-3 mb-4 text-xs text-[var(--muted-foreground)]">
                <span className="flex items-center gap-1">
                  <Clock size={11} />
                  {g.duree}
                </span>
                <span>{g.etapes} étapes</span>
              </div>

              {/* Docs */}
              <div className="mb-4">
                <p className="text-[10px] font-semibold text-[var(--muted-foreground)] uppercase tracking-wide mb-1.5 font-[family-name:var(--font-data)]">
                  DOCUMENTS NÉCESSAIRES
                </p>
                <div className="flex flex-wrap gap-1">
                  {g.docs.slice(0, 3).map((d) => (
                    <span key={d} className="text-[10px] px-2 py-0.5 bg-[var(--muted)] rounded text-[var(--muted-foreground)] border border-[var(--border)]">
                      {d}
                    </span>
                  ))}
                  {g.docs.length > 3 && (
                    <span className="text-[10px] px-2 py-0.5 bg-[var(--muted)] rounded text-[var(--muted-foreground)]">
                      +{g.docs.length - 3}
                    </span>
                  )}
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] group-hover:gap-2.5 transition-all">
                Voir le guide <ChevronRight size={14} />
              </span>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="w-12 h-12 rounded-full bg-[var(--muted)] flex items-center justify-center mx-auto mb-3">
              <BookOpen size={20} className="text-[var(--muted-foreground)]" />
            </div>
            <p className="text-sm text-[var(--muted-foreground)]">Aucun guide trouvé pour cette recherche.</p>
          </div>
        )}
      </div>
    </div>
  );
}
