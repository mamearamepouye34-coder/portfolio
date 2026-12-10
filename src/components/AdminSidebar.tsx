import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  AlertOctagon,
  ClipboardList,
  Users,
  BarChart2,
  Settings,
  ArrowLeft,
} from 'lucide-react';

const items = [
  { label: 'Vue d\'ensemble', path: '/admin', icon: <LayoutDashboard size={16} />, exact: true },
  { label: 'Terrains', path: '/admin/terrains', icon: <Map size={16} /> },
  { label: 'Signalements', path: '/admin/signalements', icon: <AlertOctagon size={16} /> },
  { label: 'Demandes', path: '/admin/demandes', icon: <ClipboardList size={16} /> },
  { label: 'Utilisateurs', path: '/admin/utilisateurs', icon: <Users size={16} /> },
  { label: 'Statistiques', path: '/admin/statistiques', icon: <BarChart2 size={16} /> },
  { label: 'Paramètres', path: '/admin/parametres', icon: <Settings size={16} /> },
];

export default function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string, exact = false) =>
    exact ? location.pathname === path : location.pathname.startsWith(path);

  return (
    <aside className="w-56 flex-shrink-0 hidden md:flex flex-col border-r border-[var(--border)] bg-[var(--card)] min-h-[calc(100vh-3.5rem)]">
      <div className="px-3 py-4 flex-1">
        <p className="text-[10px] font-semibold text-[var(--muted-foreground)] uppercase tracking-widest px-2 mb-2 font-[family-name:var(--font-data)]">
          Administration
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
