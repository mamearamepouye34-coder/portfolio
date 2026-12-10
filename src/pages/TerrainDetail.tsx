import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  FileText,
  History,
  AlertOctagon,
  BookOpen,
  Heart,
  Share2,
  Download,
  CheckCircle,
  Clock,
  ExternalLink,
  Info,
} from 'lucide-react';
import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';

const terrain = {
  id: 'SF-DKR-02458',
  region: 'Dakar',
  commune: 'Rufisque',
  quartier: 'Touba Cazabane',
  surface: '420 m²',
  usage: 'Résidentiel',
  completude: 72,
  status: 'disponible' as const,
  coordonnees: '14.7167° N, 17.2833° O',
  cadastre: 'Section B — Feuille 12',
  docs: [
    { label: 'Plan de masse', dispo: true, note: 'Disponible' },
    { label: 'Titre foncier', dispo: false, note: 'À demander à la Direction des Domaines' },
    { label: 'Certificat de propriété', dispo: false, note: 'Non disponible dans nos données' },
    { label: 'Permis de construire', dispo: true, note: 'Disponible (2021)' },
    { label: 'Attestation de localisation', dispo: true, note: 'Disponible' },
  ],
  historique: [
    { date: 'Mar 2026', event: 'Données mises à jour', type: 'info' },
    { date: 'Jan 2025', event: 'Demande de vérification enregistrée', type: 'action' },
    { date: 'Déc 2023', event: 'Parcelle référencée dans le cadastre numérique', type: 'info' },
    { date: 'Juil 2021', event: 'Permis de construire délivré', type: 'success' },
  ],
  signalements: 0,
  demarches: [
    { label: 'Consulter le plan de masse', priorite: 'Recommandé', path: '/demarches/plan-masse' },
    { label: 'Vérifier le titre foncier auprès des Domaines', priorite: 'Essentiel', path: '/demarches/titre-foncier' },
    { label: 'Contacter la Mairie de Rufisque', priorite: 'Recommandé', path: '/demarches' },
  ],
};

type TabKey = 'localisation' | 'cadastre' | 'documents' | 'historique' | 'signalements' | 'demarches';

const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'localisation', label: 'Localisation', icon: <MapPin size={14} /> },
  { key: 'cadastre', label: 'Informations cadastrales', icon: <Info size={14} /> },
  { key: 'documents', label: 'Documents', icon: <FileText size={14} /> },
  { key: 'historique', label: 'Historique', icon: <History size={14} /> },
  { key: 'signalements', label: 'Signalements', icon: <AlertOctagon size={14} /> },
  { key: 'demarches', label: 'Démarches', icon: <BookOpen size={14} /> },
];

export default function TerrainDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<TabKey>('localisation');
  const [favorited, setFavorited] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-[var(--card)] border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
          <button onClick={() => navigate('/')} className="hover:text-[var(--foreground)] transition-colors">Accueil</button>
          <span>/</span>
          <button onClick={() => navigate('/verifier')} className="hover:text-[var(--foreground)] transition-colors">Vérifier un terrain</button>
          <span>/</span>
          <span className="text-[var(--foreground)] font-[family-name:var(--font-data)]">{id}</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {/* Top bar */}
        <div className="flex items-start gap-4 mb-6">
          <button
            onClick={() => navigate('/verifier')}
            className="flex items-center gap-1.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors mt-1"
          >
            <ArrowLeft size={14} />
            Retour
          </button>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-[family-name:var(--font-data)] text-sm text-[var(--muted-foreground)]">{terrain.id}</span>
              <StatusBadge status={terrain.status} />
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
              Parcelle — {terrain.commune}, {terrain.quartier}
            </h1>
            <p className="text-sm text-[var(--muted-foreground)] mt-1 flex items-center gap-1.5">
              <Info size={12} />
              Données indicatives. Vérification recommandée auprès de l'administration compétente.
            </p>
          </div>
          {/* Actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => setFavorited(!favorited)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded border text-sm font-medium transition-all ${
                favorited
                  ? 'bg-red-50 border-red-200 text-red-600'
                  : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--primary)]/40'
              }`}
            >
              <Heart size={14} fill={favorited ? 'currentColor' : 'none'} />
              <span className="hidden sm:inline">{favorited ? 'Favori' : 'Ajouter'}</span>
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 rounded border border-[var(--border)] bg-[var(--card)] text-sm font-medium text-[var(--muted-foreground)] hover:border-[var(--primary)]/40 transition-all">
              <Share2 size={14} />
              <span className="hidden sm:inline">Partager</span>
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 rounded border border-[var(--border)] bg-[var(--card)] text-sm font-medium text-[var(--muted-foreground)] hover:border-[var(--primary)]/40 transition-all">
              <Download size={14} />
              <span className="hidden sm:inline">Exporter</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-0 border-b border-[var(--border)] mb-6 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap -mb-px ${
                    activeTab === tab.key
                      ? 'border-[var(--primary)] text-[var(--primary)]'
                      : 'border-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                  {tab.key === 'signalements' && terrain.signalements > 0 && (
                    <span className="ml-1 w-4 h-4 rounded-full bg-red-100 text-red-700 text-[10px] flex items-center justify-center">
                      {terrain.signalements}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Tab content */}
            {activeTab === 'localisation' && (
              <div>
                {/* Mock map */}
                <div className="w-full h-64 bg-[#E8F0E9] rounded-lg border border-[var(--border)] overflow-hidden relative mb-4">
                  <svg viewBox="0 0 600 300" className="w-full h-full" fill="none">
                    <rect width="600" height="300" fill="#E8F0E9" />
                    {/* Grid */}
                    {[0,1,2,3,4,5,6,7,8,9,10].map(i => (
                      <line key={`v${i}`} x1={i*60} y1="0" x2={i*60} y2="300" stroke="#C8D8CA" strokeWidth="0.5" />
                    ))}
                    {[0,1,2,3,4,5].map(i => (
                      <line key={`h${i}`} x1="0" y1={i*60} x2="600" y2={i*60} stroke="#C8D8CA" strokeWidth="0.5" />
                    ))}
                    {/* Roads */}
                    <path d="M0 150 L600 150" stroke="#D4C8B0" strokeWidth="8" />
                    <path d="M200 0 L200 300" stroke="#D4C8B0" strokeWidth="6" />
                    <path d="M400 0 L400 300" stroke="#D4C8B0" strokeWidth="4" />
                    <path d="M0 80 L600 80" stroke="#D4C8B0" strokeWidth="3" />
                    <path d="M0 220 L600 220" stroke="#D4C8B0" strokeWidth="3" />
                    {/* Parcelles */}
                    <rect x="220" y="100" width="80" height="55" fill="#B7D5BA" stroke="#1B4332" strokeWidth="1.5" rx="1" />
                    <rect x="305" y="100" width="60" height="55" fill="#D8E8DA" stroke="#9BB8A0" strokeWidth="1" rx="1" />
                    <rect x="220" y="160" width="80" height="60" fill="#D8E8DA" stroke="#9BB8A0" strokeWidth="1" rx="1" />
                    <rect x="305" y="160" width="60" height="60" fill="#D8E8DA" stroke="#9BB8A0" strokeWidth="1" rx="1" />
                    <rect x="130" y="100" width="85" height="55" fill="#D8E8DA" stroke="#9BB8A0" strokeWidth="1" rx="1" />
                    <rect x="370" y="100" width="75" height="115" fill="#D8E8DA" stroke="#9BB8A0" strokeWidth="1" rx="1" />
                    {/* Highlight */}
                    <rect x="220" y="100" width="80" height="55" fill="none" stroke="#1B4332" strokeWidth="2.5" rx="1" />
                    {/* Pin */}
                    <circle cx="260" cy="127" r="10" fill="#1B4332" />
                    <circle cx="260" cy="127" r="4" fill="white" />
                    <line x1="260" y1="137" x2="260" y2="145" stroke="#1B4332" strokeWidth="2" />
                  </svg>
                  <button
                    onClick={() => navigate('/carte')}
                    className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur text-[var(--foreground)] text-xs font-medium rounded shadow-sm border border-[var(--border)] hover:bg-white transition-colors"
                  >
                    <ExternalLink size={11} />
                    Ouvrir la carte complète
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Région', value: terrain.region },
                    { label: 'Commune', value: terrain.commune },
                    { label: 'Quartier', value: terrain.quartier },
                    { label: 'Coordonnées GPS', value: terrain.coordonnees },
                  ].map((item) => (
                    <div key={item.label} className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-4">
                      <p className="text-xs text-[var(--muted-foreground)] mb-1">{item.label}</p>
                      <p className="text-sm font-medium text-[var(--foreground)]">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'cadastre' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Référence cadastrale', value: terrain.id },
                  { label: 'Section cadastrale', value: terrain.cadastre },
                  { label: 'Surface déclarée', value: terrain.surface },
                  { label: 'Usage déclaré', value: terrain.usage },
                  { label: 'Région', value: terrain.region },
                  { label: 'Commune', value: terrain.commune },
                ].map((item) => (
                  <div key={item.label} className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-4">
                    <p className="text-xs text-[var(--muted-foreground)] mb-1">{item.label}</p>
                    <p className="text-sm font-medium text-[var(--foreground)] font-[family-name:var(--font-data)]">
                      {item.value}
                    </p>
                  </div>
                ))}
                <div className="col-span-full p-4 bg-amber-50 border border-amber-200 rounded-lg flex gap-3">
                  <Info size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800">
                    Ces informations sont extraites des données cadastrales disponibles. Elles doivent être vérifiées auprès de la Direction des Domaines et du Patrimoine de l'État.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'documents' && (
              <div className="flex flex-col gap-3">
                {terrain.docs.map((doc) => (
                  <div
                    key={doc.label}
                    className="flex items-center justify-between bg-[var(--card)] border border-[var(--border)] rounded-lg px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-7 h-7 rounded flex items-center justify-center ${doc.dispo ? 'bg-green-50 text-green-600' : 'bg-[var(--muted)] text-[var(--muted-foreground)]'}`}>
                        {doc.dispo ? <CheckCircle size={14} /> : <FileText size={14} />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[var(--foreground)]">{doc.label}</p>
                        <p className="text-xs text-[var(--muted-foreground)]">{doc.note}</p>
                      </div>
                    </div>
                    {doc.dispo && (
                      <button className="flex items-center gap-1 text-xs text-[var(--primary)] font-medium hover:underline">
                        <Download size={12} />
                        Télécharger
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'historique' && (
              <div className="relative pl-4">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-[var(--border)]" />
                <div className="flex flex-col gap-4">
                  {terrain.historique.map((h, i) => (
                    <div key={i} className="relative pl-5">
                      <div
                        className={`absolute -left-5 top-1 w-3 h-3 rounded-full border-2 ${
                          h.type === 'success'
                            ? 'bg-green-500 border-green-500'
                            : h.type === 'action'
                            ? 'bg-[var(--accent)] border-[var(--accent)]'
                            : 'bg-[var(--muted)] border-[var(--border)]'
                        }`}
                        style={{ left: '-1.25rem' }}
                      />
                      <p className="text-xs text-[var(--muted-foreground)] mb-0.5 font-[family-name:var(--font-data)]">
                        {h.date}
                      </p>
                      <p className="text-sm text-[var(--foreground)]">{h.event}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'signalements' && (
              <div className="text-center py-10">
                <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle size={20} className="text-green-600" />
                </div>
                <h3 className="font-semibold text-[var(--foreground)] mb-1">Aucun signalement actif</h3>
                <p className="text-sm text-[var(--muted-foreground)] mb-4">
                  Aucune anomalie signalée pour cette parcelle à ce jour.
                </p>
                <button
                  onClick={() => navigate('/signalement')}
                  className="flex items-center gap-1.5 px-4 py-2 bg-[var(--card)] border border-[var(--border)] text-sm font-medium text-[var(--foreground)] rounded-md hover:border-[var(--primary)]/40 transition-colors mx-auto"
                >
                  <AlertOctagon size={14} />
                  Faire un signalement
                </button>
              </div>
            )}

            {activeTab === 'demarches' && (
              <div className="flex flex-col gap-3">
                {terrain.demarches.map((d, i) => (
                  <button
                    key={i}
                    onClick={() => navigate(d.path)}
                    className="group flex items-center justify-between text-left bg-[var(--card)] border border-[var(--border)] rounded-lg px-4 py-3.5 hover:border-[var(--primary)]/40 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 px-2 py-0.5 rounded text-[10px] font-semibold flex-shrink-0 ${
                        d.priorite === 'Essentiel'
                          ? 'bg-[var(--primary)] text-white'
                          : 'bg-[var(--secondary)] text-[var(--primary)]'
                      }`}>
                        {d.priorite}
                      </div>
                      <p className="text-sm font-medium text-[var(--foreground)]">{d.label}</p>
                    </div>
                    <BookOpen size={14} className="text-[var(--muted-foreground)] group-hover:text-[var(--primary)] transition-colors flex-shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-4">
            {/* Summary card */}
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-5">
              <p className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-widest mb-3 font-[family-name:var(--font-data)]">
                RÉSUMÉ
              </p>
              <div className="flex flex-col gap-3">
                <div>
                  <p className="text-xs text-[var(--muted-foreground)] mb-0.5">Référence</p>
                  <p className="text-sm font-medium font-[family-name:var(--font-data)] text-[var(--foreground)]">
                    {terrain.id}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[var(--muted-foreground)] mb-0.5">Statut des informations</p>
                  <StatusBadge status={terrain.status} />
                </div>
                <div>
                  <p className="text-xs text-[var(--muted-foreground)] mb-1.5">Complétude des données</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-[var(--muted)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[var(--primary)] rounded-full"
                        style={{ width: `${terrain.completude}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-[var(--primary)] font-[family-name:var(--font-data)]">
                      {terrain.completude}%
                    </span>
                  </div>
                </div>
                <div className="pt-2 border-t border-[var(--border)]">
                  <p className="text-xs text-[var(--muted-foreground)] mb-1">Surface</p>
                  <p className="text-sm font-medium">{terrain.surface}</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--muted-foreground)] mb-1">Usage</p>
                  <p className="text-sm font-medium">{terrain.usage}</p>
                </div>
              </div>
            </div>

            {/* Quick actions */}
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-5">
              <p className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-widest mb-3 font-[family-name:var(--font-data)]">
                ACTIONS
              </p>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setFavorited(!favorited)}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-left text-[var(--foreground)] hover:bg-[var(--muted)] rounded transition-colors"
                >
                  <Heart size={14} className="text-[var(--muted-foreground)]" />
                  {favorited ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                </button>
                <button
                  onClick={() => navigate('/signalement')}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-left text-[var(--foreground)] hover:bg-[var(--muted)] rounded transition-colors"
                >
                  <AlertOctagon size={14} className="text-[var(--muted-foreground)]" />
                  Signaler une anomalie
                </button>
                <button
                  onClick={() => navigate('/carte')}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-left text-[var(--foreground)] hover:bg-[var(--muted)] rounded transition-colors"
                >
                  <MapPin size={14} className="text-[var(--muted-foreground)]" />
                  Voir sur la carte
                </button>
              </div>
            </div>

            {/* Notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex gap-2">
                <Clock size={14} className="text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-amber-800 mb-1">Vérification recommandée</p>
                  <p className="text-xs text-amber-700 leading-relaxed">
                    Ces informations sont à titre indicatif. Rapprochez-vous de la Direction des Domaines ou de la Mairie compétente pour toute démarche officielle.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
