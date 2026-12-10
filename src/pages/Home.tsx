import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  ChevronRight,
  ArrowRight,
  MapPin,
  ShieldCheck,
  BookOpen,
  Bell,
  AlertOctagon,
  FileText,
  CheckCircle,
  TrendingUp,
} from 'lucide-react';
import Header from '../components/Header';

const stats = [
  { label: 'Terrains référencés', value: '42 800', sub: 'dans 14 régions' },
  { label: 'Recherches effectuées', value: '128 400', sub: 'depuis le lancement' },
  { label: 'Signalements traités', value: '1 290', sub: 'taux de traitement 87%' },
  { label: 'Communes couvertes', value: '556', sub: 'sur 557 communes' },
];

const features = [
  {
    icon: <Search size={20} />,
    title: 'Vérifier un terrain',
    desc: 'Recherchez par référence de parcelle, localisation ou zone. Consultez les informations cadastrales disponibles.',
    path: '/verifier',
    cta: 'Lancer une recherche',
  },
  {
    icon: <MapPin size={20} />,
    title: 'Carte foncière',
    desc: 'Naviguez sur la carte interactive. Visualisez les parcelles et consultez leurs informations directement.',
    path: '/carte',
    cta: 'Ouvrir la carte',
  },
  {
    icon: <BookOpen size={20} />,
    title: 'Guide des démarches',
    desc: 'Comprenez les étapes pour acheter, vérifier ou sécuriser un terrain. Guides pratiques et accessibles.',
    path: '/demarches',
    cta: 'Consulter les guides',
  },
  {
    icon: <AlertOctagon size={20} />,
    title: 'Signaler une anomalie',
    desc: 'Vous avez constaté une vente suspecte ou une information incorrecte ? Effectuez un signalement.',
    path: '/signalement',
    cta: 'Faire un signalement',
  },
];

const steps = [
  {
    num: '01',
    title: 'Recherchez',
    desc: 'Trouvez votre terrain ou votre zone par référence, localisation ou sur la carte.',
    icon: <Search size={18} />,
  },
  {
    num: '02',
    title: 'Consultez',
    desc: "Découvrez les informations cadastrales disponibles pour la parcelle sélectionnée.",
    icon: <FileText size={18} />,
  },
  {
    num: '03',
    title: 'Vérifiez',
    desc: 'Identifiez les documents et démarches nécessaires auprès des administrations compétentes.',
    icon: <ShieldCheck size={18} />,
  },
  {
    num: '04',
    title: 'Suivez',
    desc: 'Gardez une trace de vos recherches, demandes et signalements dans votre espace personnel.',
    icon: <Bell size={18} />,
  },
];

const zones = ['Dakar', 'Rufisque', 'Thiès', 'Diamniadio', 'Mbour', 'Saint-Louis'];

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<'reference' | 'localisation' | 'zone'>('reference');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/verifier?q=${encodeURIComponent(query)}&type=${searchType}`);
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      {/* Hero */}
      <section className="relative bg-[var(--primary)] overflow-hidden">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Decorative map shapes */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none hidden lg:block">
          <svg viewBox="0 0 600 500" className="w-full h-full" fill="none">
            <path d="M80 120 L180 80 L320 140 L400 100 L500 160 L480 280 L360 320 L200 300 L80 240Z" stroke="white" strokeWidth="1" />
            <path d="M160 200 L240 180 L300 220 L260 270 L180 260Z" stroke="white" strokeWidth="1" fill="white" fillOpacity="0.05" />
            <path d="M320 150 L400 130 L440 190 L380 230 L300 200Z" stroke="white" strokeWidth="1" fill="white" fillOpacity="0.05" />
            <circle cx="200" cy="225" r="4" fill="white" />
            <circle cx="360" cy="185" r="4" fill="white" />
            <circle cx="420" cy="195" r="6" fill="white" fillOpacity="0.5" />
            <line x1="200" y1="225" x2="360" y2="185" stroke="white" strokeWidth="0.5" strokeDasharray="4 4" />
            <path d="M150 350 L250 320 L350 360 L300 420 L180 410Z" stroke="white" strokeWidth="1" fill="white" fillOpacity="0.03" />
            <path d="M400 300 L480 280 L520 340 L460 380 L380 360Z" stroke="white" strokeWidth="1" fill="white" fillOpacity="0.03" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/10 text-white/80 text-xs font-medium mb-6 font-[family-name:var(--font-data)] tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-[#52C97B] animate-pulse" />
              PLATEFORME OFFICIELLE — DONNÉES INDICATIVES
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-4 font-[family-name:var(--font-heading)]">
              Votre terrain mérite
              <br />
              d'être vérifié.
            </h1>
            <p className="text-lg text-white/75 leading-relaxed mb-8 max-w-lg">
              Consultez les informations disponibles, comprenez les démarches et prenez des décisions plus éclairées avant de vous engager.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <button
                onClick={() => navigate('/verifier')}
                className="flex items-center justify-center gap-2 px-5 py-3 bg-white text-[var(--primary)] font-semibold rounded-md hover:bg-white/95 transition-colors text-sm"
              >
                <Search size={16} />
                Vérifier un terrain
              </button>
              <button
                onClick={() => navigate('/demarches')}
                className="flex items-center justify-center gap-2 px-5 py-3 border border-white/30 text-white font-medium rounded-md hover:bg-white/10 transition-colors text-sm"
              >
                Comprendre les démarches
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Search bar */}
            <div className="bg-white rounded-lg p-1 shadow-xl">
              {/* Type tabs */}
              <div className="flex gap-0 px-1 pt-1 pb-2">
                {[
                  { k: 'reference', label: 'Référence parcelle' },
                  { k: 'localisation', label: 'Localisation' },
                  { k: 'zone', label: 'Zone' },
                ].map((t) => (
                  <button
                    key={t.k}
                    onClick={() => setSearchType(t.k as typeof searchType)}
                    className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                      searchType === t.k
                        ? 'bg-[var(--secondary)] text-[var(--primary)]'
                        : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <form onSubmit={handleSearch} className="flex gap-2 px-1 pb-1">
                <div className="flex-1 relative">
                  <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={
                      searchType === 'reference'
                        ? 'Ex: SF-DKR-02458'
                        : searchType === 'localisation'
                        ? 'Ex: Dakar, Rufisque, Pikine...'
                        : 'Ex: Diamniadio, Zone industrielle...'
                    }
                    className="w-full pl-8 pr-4 py-2.5 text-sm bg-[var(--muted)] rounded border border-[var(--border)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-4 py-2.5 bg-[var(--primary)] text-white text-sm font-semibold rounded hover:bg-[#153828] transition-colors"
                >
                  <Search size={15} />
                  <span className="hidden sm:inline">Rechercher</span>
                </button>
              </form>
            </div>

            <p className="text-xs text-white/50 mt-3">
              Données à titre indicatif. Vérification recommandée auprès de l'administration compétente.
            </p>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-[var(--card)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[var(--border)]">
            {stats.map((s) => (
              <div key={s.label} className="px-6 py-5">
                <div className="text-2xl font-bold text-[var(--primary)] font-[family-name:var(--font-heading)]">
                  {s.value}
                </div>
                <div className="text-sm font-medium text-[var(--foreground)] mt-0.5">{s.label}</div>
                <div className="text-xs text-[var(--muted-foreground)] mt-0.5">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-2 font-[family-name:var(--font-data)]">
              COMMENT ÇA MARCHE
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
              Un parcours simple et transparent
            </h2>
          </div>
          <button
            onClick={() => navigate('/demarches')}
            className="flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] hover:gap-2.5 transition-all"
          >
            Tous les guides <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.num} className="relative">
              {/* Connector */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-[calc(50%+2rem)] right-[-1rem] h-px bg-[var(--border)]" />
              )}
              <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-5 h-full hover:border-[var(--primary)]/30 hover:shadow-sm transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[var(--secondary)] flex items-center justify-center text-[var(--primary)] flex-shrink-0">
                    {step.icon}
                  </div>
                  <span className="text-2xl font-bold text-[var(--border)] font-[family-name:var(--font-data)]">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-semibold text-[var(--foreground)] mb-1.5 font-[family-name:var(--font-heading)]">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features grid */}
      <section className="bg-[var(--card)] border-y border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="mb-10">
            <p className="text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-2 font-[family-name:var(--font-data)]">
              FONCTIONNALITÉS
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
              Tout ce dont vous avez besoin
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((f) => (
              <button
                key={f.path}
                onClick={() => navigate(f.path)}
                className="group text-left bg-[var(--background)] border border-[var(--border)] rounded-lg p-6 hover:border-[var(--primary)]/40 hover:bg-[var(--secondary)]/20 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--primary)] flex items-center justify-center text-white mb-4 group-hover:scale-105 transition-transform">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-[var(--foreground)] mb-1.5 font-[family-name:var(--font-heading)]">
                  {f.title}
                </h3>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-4">{f.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] group-hover:gap-2.5 transition-all">
                  {f.cta} <ChevronRight size={14} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Zones couvertes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[var(--accent)] uppercase tracking-widest mb-1 font-[family-name:var(--font-data)]">
              COUVERTURE GÉOGRAPHIQUE
            </p>
            <h2 className="text-xl font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
              Zones référencées
            </h2>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {zones.map((z) => (
            <button
              key={z}
              onClick={() => navigate(`/verifier?q=${z}&type=zone`)}
              className="flex items-center gap-1.5 px-4 py-2 bg-[var(--card)] border border-[var(--border)] rounded-full text-sm font-medium text-[var(--foreground)] hover:border-[var(--primary)]/40 hover:bg-[var(--secondary)] hover:text-[var(--primary)] transition-all"
            >
              <MapPin size={13} />
              {z}
            </button>
          ))}
          <button
            onClick={() => navigate('/carte')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
          >
            Et 550 autres communes →
          </button>
        </div>
      </section>

      {/* CTA banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-[var(--primary)] rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 font-[family-name:var(--font-heading)]">
              Créez votre espace citoyen
            </h2>
            <p className="text-white/70 text-sm">
              Sauvegardez vos recherches, suivez vos démarches et recevez des alertes.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <button
              onClick={() => navigate('/espace-citoyen')}
              className="px-6 py-3 bg-white text-[var(--primary)] font-semibold rounded-md hover:bg-white/95 transition-colors text-sm"
            >
              Créer un compte
            </button>
            <button
              onClick={() => navigate('/espace-citoyen')}
              className="px-6 py-3 border border-white/30 text-white font-medium rounded-md hover:bg-white/10 transition-colors text-sm"
            >
              Se connecter
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--card)] border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 bg-[var(--primary)] rounded flex items-center justify-center">
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1L14 5V11L8 15L2 11V5L8 1Z" stroke="white" strokeWidth="1.5" fill="none" />
                  <circle cx="8" cy="8" r="1.5" fill="white" />
                </svg>
              </div>
              <span className="text-sm font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
                SEN FONCIER
              </span>
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-[var(--muted-foreground)]">
              <button onClick={() => navigate('/apropos')} className="hover:text-[var(--foreground)] transition-colors">À propos</button>
              <button className="hover:text-[var(--foreground)] transition-colors">Mentions légales</button>
              <button className="hover:text-[var(--foreground)] transition-colors">Politique de confidentialité</button>
              <button className="hover:text-[var(--foreground)] transition-colors">Accessibilité</button>
            </div>
            <p className="text-xs text-[var(--muted-foreground)]">
              © 2026 Sen Foncier — Données indicatives
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
