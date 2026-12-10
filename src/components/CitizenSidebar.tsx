import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Search,
  Heart,
  AlertOctagon,
  ClipboardList,
  Bell,
  User,
  ArrowLeft,
} from 'lucide-react';

const items = [
  { label: 'Tableau de bord', path: '/espace-citoyen', icon: <LayoutDashboard size={16} />, exact: true },
  { label: 'Mes recherches', path: '/espace-citoyen/recherches', icon: <Search size={16} /> },
  { label: 'Mes favoris', path: '/espace-citoyen/favoris', icon: <Heart size={16} /> },
  { label: 'Mes signalements', path: '/espace-citoyen/signalements', icon: <AlertOctagon size={16} /> },
  { label: 'Mes démarches', path: '/espace-citoyen/demarches', icon: <ClipboardList size={16} /> },
  { label: 'Notifications', path: '/espace-citoyen/notifications', icon: <Bell size={16} /> },
  { label: 'Mon profil', path: '/espace-citoyen/profil', icon: <User size={16} /> },
];

export default function CitizenSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string, exact = false) =>
    exact ? location.pathname === path : location.pathname.startsWith(path);

  return (
    <aside className="w-56 flex-shrink-0 hidden md:flex flex-col border-r border-[var(--border)] bg-[var(--card)] min-h-[calc(100vh-3.5rem)]">
      <div className="px-3 py-4 flex-1">
        <p className="text-[10px] font-semibold text-[var(--muted-foreground)] uppercase tracking-widest px-2 mb-2 font-[family-name:var(--font-data)]">
          Espace citoyen
        </p>
        <nav className="flex flex-col gap-0.5">
          {items.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-2.5 px-2 py-2 rounded text-sm font-medium transition-colors text-left w-full ${
                isActive(item.path, item.exact)
                  ? 'bg-[var(--secondary)] text-[var(--primary)]'
                  : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="px-3 pb-4 border-t border-[var(--border)] pt-3">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 px-2 py-1.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
        >
          <ArrowLeft size={14} />
          Site public
        </button>
      </div>
    </aside>
  );
}
