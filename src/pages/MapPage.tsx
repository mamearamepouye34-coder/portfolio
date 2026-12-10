import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Layers,
  X,
  ChevronDown,
  Heart,
  ArrowRight,
  MapPin,
  ZoomIn,
  ZoomOut,
  Compass,
  Filter,
} from 'lucide-react';
import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';

const parcelles = [
  { id: 'SF-DKR-02458', x: 260, y: 127, commune: 'Rufisque', surface: '420 m²', status: 'disponible' as const, completude: 72 },
  { id: 'SF-DKR-02459', x: 335, y: 127, commune: 'Rufisque', surface: '310 m²', status: 'incomplet' as const, completude: 35 },
  { id: 'SF-THS-00841', x: 180, y: 200, commune: 'Thiès Nord', surface: '850 m²', status: 'disponible' as const, completude: 90 },
  { id: 'SF-DND-00122', x: 420, y: 195, commune: 'Diamniadio', surface: '600 m²', status: 'alerte' as const, completude: 55 },
  { id: 'SF-DKR-03112', x: 300, y: 80, commune: 'Dakar Plateau', surface: '280 m²', status: 'disponible' as const, completude: 85 },
  { id: 'SF-MBR-00245', x: 140, y: 250, commune: 'Mbour Centre', surface: '700 m²', status: 'incomplet' as const, completude: 40 },
];

const statusColor: Record<string, string> = {
  disponible: '#1B4332',
  incomplet: '#D97706',
  alerte: '#DC2626',
};

const filterOptions = {
  region: ['Toutes les régions', 'Dakar', 'Thiès', 'Saint-Louis', 'Mbour'],
  type: ['Tous les types', 'Résidentiel', 'Commercial', 'Agricole', 'Industriel'],
  statut: ['Tous les statuts', 'Disponible', 'Incomplet', 'Signalement actif'],
};

export default function MapPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<typeof parcelles[0] | null>(null);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({ region: 'Toutes les régions', type: 'Tous les types', statut: 'Tous les statuts' });
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [favorited, setFavorited] = useState<Set<string>>(new Set());

  const toggleFav = (id: string) => {
    setFavorited((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  return (
    <div className="h-screen flex flex-col bg-[var(--background)]">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Left panel */}
        <div className="w-80 flex-shrink-0 flex flex-col border-r border-[var(--border)] bg-[var(--card)] overflow-hidden">
          {/* Search */}
          <div className="p-3 border-b border-[var(--border)]">
            <div className="relative mb-2">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une parcelle…"
                className="w-full pl-8 pr-3 py-2 text-sm bg-[var(--muted)] rounded border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 placeholder:text-[var(--muted-foreground)]"
              />
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-1.5 w-full px-2 py-1.5 text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
            >
              <Filter size={12} />
              Filtres
              <ChevronDown size={12} className={`ml-auto transition-transform ${filtersOpen ? 'rotate-180' : ''}`} />
            </button>

            {filtersOpen && (
              <div className="flex flex-col gap-2 mt-2 pt-2 border-t border-[var(--border)]">
                {Object.entries(filterOptions).map(([key, opts]) => (
                  <div key={key}>
                    <p className="text-[10px] font-semibold text-[var(--muted-foreground)] uppercase tracking-wide mb-1 font-[family-name:var(--font-data)]">
                      {key === 'region' ? 'Région' : key === 'type' ? 'Type' : 'Statut'}
                    </p>
                    <select
                      value={filters[key as keyof typeof filters]}
                      onChange={(e) => setFilters((f) => ({ ...f, [key]: e.target.value }))}
                      className="w-full px-2 py-1.5 text-xs bg-[var(--muted)] border border-[var(--border)] rounded focus:outline-none focus:ring-1 focus:ring-[var(--primary)]/30 text-[var(--foreground)]"
                    >
                      {opts.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Results list */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-3 py-2 flex items-center justify-between">
              <p className="text-xs text-[var(--muted-foreground)]">
                <span className="font-semibold text-[var(--foreground)]">{parcelles.length}</span> parcelles
              </p>
            </div>
            <div className="flex flex-col">
              {parcelles
                .filter((p) => p.id.toLowerCase().includes(query.toLowerCase()) || p.commune.toLowerCase().includes(query.toLowerCase()))
                .map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelected(p)}
                    className={`text-left px-3 py-3 border-b border-[var(--border)] hover:bg-[var(--muted)] transition-colors ${
                      selected?.id === p.id ? 'bg-[var(--secondary)]' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-[family-name:var(--font-data)] text-[var(--muted-foreground)] mb-0.5">
                          {p.id}
                        </p>
                        <p className="text-sm font-medium text-[var(--foreground)] truncate">{p.commune}</p>
                        <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{p.surface}</p>
                      </div>
                      <StatusBadge status={p.status} customLabel={p.status === 'disponible' ? 'Disponible' : p.status === 'incomplet' ? 'Incomplet' : 'Alerte'} />
                    </div>
                    {/* Completeness bar */}
                    <div className="mt-2 h-1 bg-[var(--muted)] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${p.completude}%`, backgroundColor: statusColor[p.status] }}
                      />
                    </div>
                  </button>
                ))}
            </div>
          </div>
        </div>

        {/* Map area */}
        <div className="flex-1 relative overflow-hidden">
          {/* Map */}
          <svg
            viewBox="0 0 600 500"
            className="w-full h-full"
            style={{ background: '#E8F0E9' }}
            onClick={() => setSelected(null)}
          >
            {/* Grid */}
            {Array.from({ length: 12 }, (_, i) => (
              <line key={`v${i}`} x1={i * 55} y1="0" x2={i * 55} y2="500" stroke="#C8D8CA" strokeWidth="0.5" />
            ))}
            {Array.from({ length: 10 }, (_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 55} x2="600" y2={i * 55} stroke="#C8D8CA" strokeWidth="0.5" />
            ))}

            {/* Water */}
            <path d="M0 380 Q150 360 300 390 Q450 420 600 400 L600 500 L0 500Z" fill="#C5D8E0" opacity="0.6" />

            {/* Roads */}
            <path d="M0 170 L600 170" stroke="#D4C8B0" strokeWidth="10" />
            <path d="M200 0 L200 500" stroke="#D4C8B0" strokeWidth="8" />
            <path d="M400 0 L400 500" stroke="#D4C8B0" strokeWidth="5" />
            <path d="M0 300 L600 300" stroke="#D4C8B0" strokeWidth="5" />
            <path d="M80 0 L80 500" stroke="#D4C8B0" strokeWidth="3" />
            <path d="M500 0 L500 500" stroke="#D4C8B0" strokeWidth="3" />
            <path d="M0 80 L600 80" stroke="#D4C8B0" strokeWidth="3" />

            {/* Zone fills */}
            <rect x="210" y="100" width="180" height="160" fill="#D8E8DA" opacity="0.5" />
            <rect x="90" y="185" width="105" height="110" fill="#D8E8DA" opacity="0.5" />
            <rect x="410" y="185" width="85" height="110" fill="#D8E8DA" opacity="0.5" />

            {/* Parcelles */}
            {parcelles.map((p) => (
              <g key={p.id} onClick={(e) => { e.stopPropagation(); setSelected(p); }}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={selected?.id === p.id ? 14 : 10}
                  fill={statusColor[p.status]}
                  opacity={selected && selected.id !== p.id ? 0.5 : 1}
                  className="cursor-pointer transition-all"
                />
                <circle cx={p.x} cy={p.y} r={5} fill="white" />
                {selected?.id === p.id && (
                  <circle cx={p.x} cy={p.y} r={20} fill={statusColor[p.status]} opacity={0.15} />
                )}
              </g>
            ))}

            {/* Labels */}
            <text x="245" y="165" fontSize="9" fill="#4B5563" fontFamily="JetBrains Mono, monospace">RUFISQUE</text>
            <text x="110" y="180" fontSize="9" fill="#4B5563" fontFamily="JetBrains Mono, monospace">THIÈS</text>
            <text x="415" y="180" fontSize="9" fill="#4B5563" fontFamily="JetBrains Mono, monospace">DIAMNIADIO</text>
            <text x="90" y="270" fontSize="9" fill="#4B5563" fontFamily="JetBrains Mono, monospace">MBOUR</text>

            {/* Legend — scale bar */}
            <rect x="20" y="460" width="80" height="3" fill="#1B4332" opacity="0.4" />
            <text x="20" y="475" fontSize="8" fill="#6B7280" fontFamily="Inter, sans-serif">0 km</text>
            <text x="85" y="475" fontSize="8" fill="#6B7280" fontFamily="Inter, sans-serif">5 km</text>
          </svg>

          {/* Map controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-1.5">
            {[
              { icon: <ZoomIn size={15} />, label: 'Zoom +' },
              { icon: <ZoomOut size={15} />, label: 'Zoom -' },
              { icon: <Compass size={15} />, label: 'Nord' },
              { icon: <Layers size={15} />, label: 'Couches' },
            ].map((c) => (
              <button
                key={c.label}
                title={c.label}
                className="w-8 h-8 flex items-center justify-center bg-white border border-[var(--border)] rounded shadow-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors"
              >
                {c.icon}
              </button>
            ))}
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur border border-[var(--border)] rounded-lg p-3 shadow-sm">
            <p className="text-[10px] font-semibold text-[var(--muted-foreground)] uppercase tracking-widest mb-2 font-[family-name:var(--font-data)]">
              LÉGENDE
            </p>
            {[
              { color: '#1B4332', label: 'Informations disponibles' },
              { color: '#D97706', label: 'Données incomplètes' },
              { color: '#DC2626', label: 'Signalement actif' },
            ].map((l) => (
              <div key={l.label} className="flex items-center gap-2 mb-1">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: l.color }} />
                <span className="text-xs text-[var(--foreground)]">{l.label}</span>
              </div>
            ))}
          </div>

          {/* Selected parcel panel */}
          {selected && (
            <div className="absolute top-4 left-4 w-72 bg-white border border-[var(--border)] rounded-lg shadow-lg overflow-hidden">
              <div className="flex items-start justify-between p-4 border-b border-[var(--border)]">
                <div>
                  <p className="text-xs font-[family-name:var(--font-data)] text-[var(--muted-foreground)] mb-0.5">
                    {selected.id}
                  </p>
                  <p className="text-sm font-semibold text-[var(--foreground)]">{selected.commune}</p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors mt-0.5"
                >
                  <X size={14} />
                </button>
              </div>
              <div className="p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <StatusBadge status={selected.status} />
                  <span className="text-xs text-[var(--muted-foreground)]">{selected.surface}</span>
                </div>

                {/* Completeness */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[var(--muted-foreground)]">Niveau de complétude</span>
                    <span className="font-semibold font-[family-name:var(--font-data)]">{selected.completude}%</span>
                  </div>
                  <div className="h-1.5 bg-[var(--muted)] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${selected.completude}%`, backgroundColor: statusColor[selected.status] }}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/terrain/${selected.id}`)}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-[var(--primary)] text-white text-xs font-semibold rounded hover:bg-[#153828] transition-colors"
                  >
                    Voir la fiche
                    <ArrowRight size={12} />
                  </button>
                  <button
                    onClick={() => toggleFav(selected.id)}
                    className={`w-8 h-8 flex items-center justify-center rounded border transition-all ${
                      favorited.has(selected.id)
                        ? 'bg-red-50 border-red-200 text-red-600'
                        : 'border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--primary)]/40'
                    }`}
                  >
                    <Heart size={13} fill={favorited.has(selected.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
