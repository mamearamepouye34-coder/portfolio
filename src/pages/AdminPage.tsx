import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import type { Session } from '@supabase/supabase-js';
import {
  ArrowLeft,
  Database,
  FolderKanban,
  Layers,
  LogOut,
  Palette,
  User,
} from 'lucide-react';
import ExpertisesManager from '../components/admin/ExpertisesManager';
import ProfileManager from '../components/admin/ProfileManager';
import ProjectsManager from '../components/admin/ProjectsManager';
import SupabaseGuide from '../components/admin/SupabaseGuide';
import ThemeManager from '../components/admin/ThemeManager';
import { usePortfolio } from '../context/PortfolioContext';
import { supabase } from '../lib/supabase';

type AdminTab = 'projects' | 'expertises' | 'profile' | 'theme' | 'supabase';

export default function AdminPage() {
  const { state, supabaseReady } = usePortfolio();
  const [session, setSession] = useState<Session | null>(null);
  const [authChecking, setAuthChecking] = useState(supabaseReady);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('projects');
  const [toast, setToast] = useState<{ message: string; isError?: boolean } | null>(null);

  useEffect(() => {
    if (!supabase) {
      setAuthChecking(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthChecking(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const showFeedback = (message: string, isError = false) => {
    setToast({ message, isError });
    window.setTimeout(() => setToast(null), 3500);
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError('');
    setSigningIn(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setAuthError(error.message);
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  if (authChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--pf-bg)] text-[var(--pf-fg)]">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--pf-muted)]">
          Vérification de session...
        </p>
      </div>
    );
  }

  // Supabase Auth Gate when Supabase is configured and user is not logged in
  if (supabaseReady && !session) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-[var(--pf-bg)] px-6 py-10 text-[var(--pf-fg)]">
        <div className="mx-auto flex w-full max-w-md items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[var(--pf-muted)] hover:text-[var(--pf-fg)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Retour au portfolio</span>
          </Link>
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--pf-accent)]" />
        </div>

        <form
          onSubmit={handleLogin}
          className="mx-auto w-full max-w-md border border-[var(--pf-border)] p-8 sm:p-10"
        >
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--pf-accent)]">
            Espace Admin
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight">
            Connexion
          </h1>
          <p className="mt-2 text-xs text-[var(--pf-muted)]">
            Connectez-vous avec votre compte Supabase pour gérer votre portfolio.
          </p>

          {authError && (
            <div className="mt-4 border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
              {authError}
            </div>
          )}

          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                Adresse e-mail
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mamearamepouye34@gmail.com"
                className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--pf-muted)]">
                Mot de passe
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-[var(--pf-border)] bg-transparent px-3.5 py-2.5 text-sm focus:border-[var(--pf-accent)] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={signingIn}
            className="mt-6 w-full bg-[var(--pf-fg)] py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pf-bg)] transition-colors hover:bg-[var(--pf-accent)] hover:text-[var(--pf-accent-fg)]"
          >
            {signingIn ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <div />
      </div>
    );
  }

  const tabs: Array<{ id: AdminTab; label: string; icon: typeof FolderKanban }> = [
    { id: 'projects', label: 'Projets', icon: FolderKanban },
    { id: 'expertises', label: 'Compétences', icon: Layers },
    { id: 'profile', label: 'Profil & Photo', icon: User },
    { id: 'theme', label: 'Polices & Couleurs', icon: Palette },
    { id: 'supabase', label: 'Supabase', icon: Database },
  ];

  return (
    <div className="min-h-screen bg-[var(--pf-bg)] text-[var(--pf-fg)]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--pf-border)] bg-[var(--pf-bg)]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 border border-[var(--pf-border)] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors hover:border-[var(--pf-accent)] hover:bg-[var(--pf-accent)]/15"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Voir le site</span>
            </Link>
            <div className="hidden sm:block">
              <span className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-[0.14em]">
                Admin &mdash; {state.settings.firstName} {state.settings.lastName}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-2 rounded-full border border-[var(--pf-border)] px-3 py-1 text-[11px] uppercase tracking-[0.14em]`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  supabaseReady ? 'bg-emerald-500' : 'bg-[var(--pf-accent)]'
                }`}
              />
              <span>{supabaseReady ? 'Supabase connecté' : 'Mode Aperçu Local'}</span>
            </span>

            {supabaseReady && session && (
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="inline-flex items-center gap-1.5 border border-[var(--pf-border)] px-3 py-1.5 text-xs text-[var(--pf-muted)] hover:text-[var(--pf-fg)]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Déconnexion</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Supabase status hint when env vars are not set yet */}
      {!supabaseReady && (
        <div className="border-b border-[var(--pf-border)] bg-[var(--pf-accent)]/15">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3 text-xs">
            <p>
              <strong>Supabase non encore configuré :</strong> vos modifications sont visibles en
              direct localement. Ajoutez vos clés dans <code>.env.local</code> pour sauvegarder
              dans Supabase.
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('supabase')}
              className="font-semibold underline decoration-[var(--pf-accent)] underline-offset-4"
            >
              Voir le guide SQL &amp; .env
            </button>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-6 py-8 sm:py-12">
        {/* Navigation tabs */}
        <nav
          aria-label="Sections d'administration"
          className="mb-10 flex flex-wrap gap-2 border-b border-[var(--pf-border)] pb-4"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                  active
                    ? 'bg-[var(--pf-accent)] text-[var(--pf-accent-fg)]'
                    : 'border border-[var(--pf-border)] text-[var(--pf-fg)]/75 hover:border-[var(--pf-accent)] hover:text-[var(--pf-fg)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Active section content */}
        <div>
          {activeTab === 'projects' && <ProjectsManager onFeedback={showFeedback} />}
          {activeTab === 'expertises' && <ExpertisesManager onFeedback={showFeedback} />}
          {activeTab === 'profile' && <ProfileManager onFeedback={showFeedback} />}
          {activeTab === 'theme' && <ThemeManager onFeedback={showFeedback} />}
          {activeTab === 'supabase' && <SupabaseGuide />}
        </div>
      </div>

      {/* Feedback Toast */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-50 border px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] shadow-lg ${
            toast.isError
              ? 'border-red-600 bg-red-600 text-white'
              : 'border-[var(--pf-fg)] bg-[var(--pf-fg)] text-[var(--pf-bg)]'
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}
