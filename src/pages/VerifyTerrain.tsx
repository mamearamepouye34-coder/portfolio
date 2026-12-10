import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  Hash,
  Grid,
  Map,
  ArrowRight,
  Loader2,
  Info,
} from 'lucide-react';
import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';

const mockResults = [
  {
    id: 'SF-DKR-02458',
    label: 'Parcelle SF-DKR-02458',
    region: 'Dakar',
    commune: 'Rufisque',
    surface: '420 m²',
    status: 'disponible' as const,
    completude: 72,
  },
  {
    id: 'SF-DKR-02459',
    label: 'Parcelle SF-DKR-02459',
    region: 'Dakar',
    commune: 'Rufisque',
    surface: '310 m²',
    status: 'incomplet' as const,
    completude: 35,
  },
  {
    id: 'SF-THS-00841',
    label: 'Parcelle SF-THS-00841',
    region: 'Thiès',
    commune: 'Thiès Nord',
    surface: '850 m²',
    status: 'disponible' as const,
    completude: 90,
  },
  {
    id: 'SF-DND-00122',
    label: 'Parcelle SF-DND-00122',
    region: 'Dakar',
    commune: 'Diamniadio',
    surface: '600 m²',
    status: 'alerte' as const,
    completude: 55,
  },
];

type SearchType = 'reference' | 'localisation' | 'zone' | 'carte';

export default function VerifyTerrain() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [searchType, setSearchType] = useState<SearchType>(
    (searchParams.get('type') as SearchType) || 'reference'
  );
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<typeof mockResults | null>(
    searchParams.get('q') ? mockResults : null
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResults(null);
    setTimeout(() => {
      setResults(mockResults);
      setLoading(false);
    }, 900);
  };

  const searchTabs: { key: SearchType; label: string; icon: React.ReactNode }[] = [
    { key: 'reference', label: 'Référence parcelle', icon: <Hash size={14} /> },
    { key: 'localisation', label: 'Localisation', icon: <MapPin size={14} /> },
    { key: 'zone', label: 'Zone', icon: <Grid size={14} /> },
    { key: 'carte', label: 'Sur la carte', icon: <Map size={14} /> },
  ];

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      {/* Page header */}
      <div className="bg-[var(--card)] border-b border-[var(--border)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <p className="text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-1 font-[family-name:var(--font-data)]">
            VÉRIFICATION FONCIÈRE
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)] mb-1">
            Vérifier un terrain
          </h1>
          <p className="text-sm text-[var(--muted-foreground)]">
            Consultez les informations disponibles sur une parcelle. Données à vérifier auprès de l'administration compétente.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Search type tabs */}
        <div className="flex flex-wrap gap-2 mb-4">
          {searchTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                if (tab.key === 'carte') { navigate('/carte'); return; }
                setSearchType(tab.key);
              }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                searchType === tab.key
                  ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] hover:border-[var(--primary)]/40 hover:text-[var(--foreground)]'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search form */}
        <form onSubmit={handleSearch} className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-4 mb-8">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  searchType === 'reference'
                    ? 'Entrez la référence de parcelle (ex: SF-DKR-02458)'
                    : searchType === 'localisation'
                    ? 'Commune, quartier ou adresse (ex: Rufisque, Dakar)'
                    : 'Nom de la zone (ex: Diamniadio, Zone Sud)'
                }
                className="w-full pl-9 pr-4 py-3 text-sm bg-[var(--muted)] rounded border border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-5 py-3 bg-[var(--primary)] text-white text-sm font-semibold rounded hover:bg-[#153828] transition-colors disabled:opacity-60"
            >
              {loading ? <Loader2 size={15} className="animate-spin" /> : <Search size={15} />}
              Rechercher
            </button>
          </div>

          {/* Additional filters for localisation/zone */}
          {searchType !== 'reference' && (
            <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-[var(--border)]">
              {['Dakar', 'Thiès', 'Rufisque', 'Diamniadio', 'Mbour', 'Saint-Louis'].map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => setQuery(z)}
                  className="px-3 py-1 text-xs bg-[var(--muted)] rounded-full text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--primary)] transition-colors border border-[var(--border)]"
                >
                  {z}
                </button>
              ))}
            </div>
          )}
        </form>

        {/* Loading state */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16 text-[var(--muted-foreground)]">
            <Loader2 size={28} className="animate-spin mb-3" />
            <p className="text-sm">Recherche en cours…</p>
          </div>
        )}

        {/* Results */}
        {results && !loading && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-[var(--muted-foreground)]">
                <span className="font-semibold text-[var(--foreground)]">{results.length} résultats</span> trouvés
                {query && ` pour « ${query} »`}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)] bg-[var(--muted)] px-3 py-1.5 rounded-full border border-[var(--border)]">
                <Info size={12} />
                Données indicatives — vérification recommandée
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {results.map((r) => (
                <button
                  key={r.id}
                  onClick={() => navigate(`/terrain/${r.id}`)}
                  className="group text-left bg-[var(--card)] border border-[var(--border)] rounded-lg px-5 py-4 hover:border-[var(--primary)]/40 hover:shadow-sm transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="font-mono text-xs text-[var(--muted-foreground)] font-[family-name:var(--font-data)]">
                          {r.id}
                        </span>
                        <StatusBadge status={r.status} />
                        {r.status === 'alerte' && (
                          <span className="text-xs text-red-600 font-medium">Signalement en cours</span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--foreground)]">
                        <span className="flex items-center gap-1">
                          <MapPin size={12} className="text-[var(--muted-foreground)]" />
                          {r.region} — {r.commune}
                        </span>
                        <span className="text-[var(--muted-foreground)]">Surface : {r.surface}</span>
                      </div>

                      {/* Completeness bar */}
                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex-1 h-1.5 bg-[var(--muted)] rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${r.completude}%`,
                              backgroundColor:
                                r.completude >= 70
                                  ? 'var(--primary)'
                                  : r.completude >= 40
                                  ? '#D97706'
                                  : '#DC2626',
                            }}
                          />
                        </div>
                        <span className="text-xs text-[var(--muted-foreground)] font-[family-name:var(--font-data)] flex-shrink-0">
                          {r.completude}% complétude
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                      Voir la fiche
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Empty state */}
        {!results && !loading && (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-[var(--muted)] flex items-center justify-center mx-auto mb-4">
              <Search size={24} className="text-[var(--muted-foreground)]" />
            </div>
            <h3 className="font-semibold text-[var(--foreground)] mb-1 font-[family-name:var(--font-heading)]">
              Lancez une recherche
            </h3>
            <p className="text-sm text-[var(--muted-foreground)] max-w-sm mx-auto">
              Entrez une référence de parcelle, une localisation ou une zone pour consulter les informations disponibles.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
