import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Map, FileText, BookOpen, Newspaper, Info, LogIn, Menu, X, ChevronRight, Bell } from 'lucide-react';

const navItems = [
  { label: 'Vérifier un terrain', path: '/verifier', icon: <FileText size={15} /> },
  { label: 'Carte foncière', path: '/carte', icon: <Map size={15} /> },
  { label: 'Démarches', path: '/demarches', icon: <BookOpen size={15} /> },
  { label: 'Ressources', path: '/ressources', icon: <Newspaper size={15} /> },
  { label: 'À propos', path: '/apropos', icon: <Info size={15} /> },
];

interface HeaderProps {
  variant?: 'public' | 'citizen' | 'admin';
}

export default function Header({ variant = 'public' }: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--card)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 group"
            >
              <div className="w-7 h-7 bg-[var(--primary)] rounded flex items-center justify-center flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1L14 5V11L8 15L2 11V5L8 1Z" stroke="white" strokeWidth="1.5" fill="none" />
                  <path d="M8 4L11 6V10L8 12L5 10V6L8 4Z" fill="white" fillOpacity="0.5" />
                  <circle cx="8" cy="8" r="1.5" fill="white" />
                </svg>
              </div>
              <div className="leading-none">
                <span className="text-sm font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)] tracking-tight">
                  SEN FONCIER
                </span>
                <p className="text-[10px] text-[var(--muted-foreground)] font-[family-name:var(--font-data)] tracking-wide">
                  PLATEFORME FONCIÈRE
                </p>
              </div>
            </button>

            {/* Desktop nav */}
            {variant === 'public' && (
              <nav className="hidden md:flex items-center gap-0.5">
                {navItems.map((item) => (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                      isActive(item.path)
                        ? 'bg-[var(--secondary)] text-[var(--primary)]'
                        : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            )}

            {/* Right side */}
            <div className="flex items-center gap-2">
              {variant === 'citizen' && (
                <>
                  <button
                    onClick={() => navigate('/espace-citoyen/notifications')}
                    className="relative w-8 h-8 flex items-center justify-center rounded hover:bg-[var(--muted)] transition-colors text-[var(--muted-foreground)]"
                  >
                    <Bell size={17} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--accent)] rounded-full"></span>
                  </button>
                  <button
                    onClick={() => navigate('/espace-citoyen')}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-[var(--muted)] hover:bg-[var(--border)] transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-[var(--primary)] flex items-center justify-center text-[10px] font-bold text-white">
                      AM
                    </div>
                    <span className="text-sm font-medium hidden sm:block">Amadou M.</span>
                  </button>
                </>
              )}
              {variant === 'admin' && (
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[var(--accent)] flex items-center justify-center text-[10px] font-bold text-white">
                    DS
                  </div>
                  <span className="text-sm font-medium hidden sm:block">Admin</span>
                </div>
              )}
              {variant === 'public' && (
                <>
                  <button
                    onClick={() => navigate('/espace-citoyen')}
                    className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                  >
                    <LogIn size={14} />
                    Connexion
                  </button>
                  <button
                    onClick={() => navigate('/verifier')}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--primary)] text-white text-sm font-semibold rounded-md hover:bg-[#153828] transition-colors"
                  >
                    Vérifier un terrain
                    <ChevronRight size={14} />
                  </button>
                </>
              )}
              {/* Mobile menu button */}
              {variant === 'public' && (
                <button
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className="md:hidden w-8 h-8 flex items-center justify-center rounded hover:bg-[var(--muted)] transition-colors"
                >
                  {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[var(--border)] bg-[var(--card)]">
            <nav className="px-4 py-3 flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => { navigate(item.path); setMobileOpen(false); }}
                  className={`flex items-center gap-2 px-3 py-2 rounded text-sm font-medium transition-colors text-left ${
                    isActive(item.path)
                      ? 'bg-[var(--secondary)] text-[var(--primary)]'
                      : 'text-[var(--foreground)] hover:bg-[var(--muted)]'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
              <div className="pt-2 border-t border-[var(--border)] mt-1">
                <button
                  onClick={() => { navigate('/espace-citoyen'); setMobileOpen(false); }}
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-[var(--muted-foreground)]"
                >
                  <LogIn size={14} />
                  Connexion
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
      <div className="h-14" />
    </>
  );
}
