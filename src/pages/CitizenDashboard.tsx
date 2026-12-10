import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import {
  Search,
  Heart,
  AlertOctagon,
  ClipboardList,
  Bell,
  ArrowRight,
  MapPin,
  CheckCircle,
  Clock,
  BookOpen,
} from 'lucide-react';
import Header from '../components/Header';
import CitizenSidebar from '../components/CitizenSidebar';
import StatusBadge from '../components/StatusBadge';

const cards = [
  { icon: <Search size={18} />, label: 'Terrains recherchés', value: '8', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: <Heart size={18} />, label: 'Favoris', value: '3', color: 'text-red-600', bg: 'bg-red-50' },
  { icon: <AlertOctagon size={18} />, label: 'Signalements', value: '1', color: 'text-amber-600', bg: 'bg-amber-50', sub: 'En cours' },
  { icon: <ClipboardList size={18} />, label: 'Démarches en cours', value: '2', color: 'text-[var(--primary)]', bg: 'bg-[var(--secondary)]' },
];

const activite = [
  {
    icon: <Heart size={14} />,
    text: 'Terrain SF-DKR-02458 ajouté aux favoris',
    date: 'Il y a 2 heures',
    action: '/terrain/SF-DKR-02458',
  },
  {
    icon: <AlertOctagon size={14} />,
    text: 'Signalement SF-2026-00482 reçu',
    date: 'Il y a 1 jour',
    action: '/espace-citoyen/signalements',
  },
  {
    icon: <BookOpen size={14} />,
    text: 'Guide « Acheter un terrain » consulté',
    date: 'Il y a 2 jours',
    action: '/demarches/acheter-terrain',
  },
  {
    icon: <Search size={14} />,
    text: 'Recherche effectuée : Diamniadio, Zone Sud',
    date: 'Il y a 3 jours',
    action: '/verifier',
  },
];

const favoris = [
  { id: 'SF-DKR-02458', commune: 'Rufisque', surface: '420 m²', status: 'disponible' as const },
  { id: 'SF-THS-00841', commune: 'Thiès Nord', surface: '850 m²', status: 'disponible' as const },
  { id: 'SF-DND-00122', commune: 'Diamniadio', surface: '600 m²', status: 'alerte' as const },
];

const demarches = [
  {
    titre: 'Vérification titre foncier — SF-DKR-02458',
    statut: 'en_cours' as const,
    date: 'Commencée le 1 sept. 2026',
    etape: 'Étape 3 sur 6',
  },
  {
    titre: 'Demande de bornage cadastral — Rufisque',
    statut: 'recu' as const,
    date: 'Commencée le 28 août 2026',
    etape: 'Étape 1 sur 3',
  },
];

function DashboardHome() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 overflow-y-auto p-6">
      {/* Welcome */}
      <div className="mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
          Bonjour, Amadou
        </h1>
        <p className="text-sm text-[var(--muted-foreground)] mt-0.5">
          Voici un aperçu de votre activité.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c) => (
          <div key={c.label} className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-4">
            <div className={`w-9 h-9 rounded-lg ${c.bg} flex items-center justify-center ${c.color} mb-3`}>
              {c.icon}
            </div>
            <p className="text-2xl font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
              {c.value}
            </p>
            <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{c.label}</p>
            {c.sub && (
              <p className="text-xs font-medium text-amber-600 mt-1">{c.sub}</p>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activité récente */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
            <h2 className="text-sm font-semibold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
              Activité récente
            </h2>
          </div>
          <div className="flex flex-col">
            {activite.map((a, i) => (
              <button
                key={i}
                onClick={() => navigate(a.action)}
                className="flex items-start gap-3 px-5 py-3.5 border-b border-[var(--border)] last:border-0 hover:bg-[var(--muted)] transition-colors text-left"
              >
                <div className="w-7 h-7 rounded-full bg-[var(--muted)] flex items-center justify-center text-[var(--muted-foreground)] flex-shrink-0 mt-0.5">
                  {a.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[var(--foreground)] leading-snug">{a.text}</p>
                  <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{a.date}</p>
                </div>
                <ArrowRight size={12} className="text-[var(--muted-foreground)] flex-shrink-0 mt-1" />
              </button>
            ))}
          </div>
        </div>

        {/* Favoris */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
            <h2 className="text-sm font-semibold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
              Mes favoris
            </h2>
            <button
              onClick={() => navigate('/espace-citoyen/favoris')}
              className="text-xs text-[var(--primary)] font-medium hover:underline"
            >
              Voir tout
            </button>
          </div>
          <div className="flex flex-col">
            {favoris.map((f) => (
              <button
                key={f.id}
                onClick={() => navigate(`/terrain/${f.id}`)}
                className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border)] last:border-0 hover:bg-[var(--muted)] transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <MapPin size={14} className="text-[var(--muted-foreground)]" />
                  <div>
                    <p className="text-xs font-[family-name:var(--font-data)] text-[var(--muted-foreground)]">{f.id}</p>
                    <p className="text-sm font-medium text-[var(--foreground)]">{f.commune} — {f.surface}</p>
                  </div>
                </div>
                <StatusBadge status={f.status} customLabel={f.status === 'disponible' ? 'Disponible' : 'Alerte'} />
              </button>
            ))}
          </div>
        </div>

        {/* Démarches */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg lg:col-span-2">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
            <h2 className="text-sm font-semibold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
              Mes démarches en cours
            </h2>
            <button
              onClick={() => navigate('/espace-citoyen/demarches')}
              className="text-xs text-[var(--primary)] font-medium hover:underline"
            >
              Voir tout
            </button>
          </div>
          <div className="flex flex-col">
            {demarches.map((d, i) => (
              <div
                key={i}
                className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)] last:border-0"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[var(--muted)] flex items-center justify-center flex-shrink-0">
                    <ClipboardList size={14} className="text-[var(--muted-foreground)]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[var(--foreground)]">{d.titre}</p>
                    <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{d.date} · {d.etape}</p>
                  </div>
                </div>
                <StatusBadge status={d.statut} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CitizenDashboard() {
  const location = useLocation();
  const isRoot = location.pathname === '/espace-citoyen';

  return (
    <div className="min-h-screen flex flex-col">
      <Header variant="citizen" />
      <div className="flex flex-1 overflow-hidden">
        <CitizenSidebar />
        {isRoot ? <DashboardHome /> : <Outlet />}
      </div>
    </div>
  );
}
