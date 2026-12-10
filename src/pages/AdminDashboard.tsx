import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AlertOctagon,
  Map,
  Users,
  ClipboardList,
  TrendingUp,
  ArrowUp,
  ArrowDown,
  Eye,
  CheckSquare,
  MoreHorizontal,
  Activity,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import Header from '../components/Header';
import AdminSidebar from '../components/AdminSidebar';
import StatusBadge from '../components/StatusBadge';

const kpis = [
  {
    label: 'Signalements',
    value: '248',
    delta: '+12',
    positive: false,
    icon: <AlertOctagon size={18} />,
    bg: 'bg-red-50',
    color: 'text-red-600',
    sub: 'Ce mois',
  },
  {
    label: 'Demandes en cours',
    value: '87',
    delta: '-5',
    positive: true,
    icon: <ClipboardList size={18} />,
    bg: 'bg-blue-50',
    color: 'text-blue-600',
    sub: 'Actives',
  },
  {
    label: 'Terrains référencés',
    value: '42 840',
    delta: '+320',
    positive: true,
    icon: <Map size={18} />,
    bg: 'bg-[var(--secondary)]',
    color: 'text-[var(--primary)]',
    sub: 'Base nationale',
  },
  {
    label: 'Utilisateurs actifs',
    value: '14 280',
    delta: '+8.2%',
    positive: true,
    icon: <Users size={18} />,
    bg: 'bg-purple-50',
    color: 'text-purple-600',
    sub: '30 derniers jours',
  },
];

const areaData = [
  { mois: 'Avr', signalements: 38, demandes: 72 },
  { mois: 'Mai', signalements: 52, demandes: 95 },
  { mois: 'Jun', signalements: 44, demandes: 88 },
  { mois: 'Jul', signalements: 61, demandes: 102 },
  { mois: 'Aoû', signalements: 55, demandes: 91 },
  { mois: 'Sep', signalements: 48, demandes: 87 },
];

const barData = [
  { zone: 'Dakar', terrains: 12400 },
  { zone: 'Thiès', terrains: 8200 },
  { zone: 'Rufisque', terrains: 6800 },
  { zone: 'Diamniadio', terrains: 4200 },
  { zone: 'Mbour', terrains: 3100 },
  { zone: 'St-Louis', terrains: 2900 },
];

const signalements = [
  {
    ref: 'SF-2026-00482',
    type: 'Vente suspecte',
    zone: 'Rufisque',
    date: '5 sept. 2026',
    statut: 'en_cours' as const,
    priorite: 'haute' as const,
  },
  {
    ref: 'SF-2026-00481',
    type: 'Document douteux',
    zone: 'Dakar Plateau',
    date: '4 sept. 2026',
    statut: 'recu' as const,
    priorite: 'normale' as const,
  },
  {
    ref: 'SF-2026-00479',
    type: 'Occupation signalée',
    zone: 'Thiès Nord',
    date: '3 sept. 2026',
    statut: 'complement' as const,
    priorite: 'haute' as const,
  },
  {
    ref: 'SF-2026-00476',
    type: 'Conflit foncier',
    zone: 'Mbour',
    date: '2 sept. 2026',
    statut: 'traite' as const,
    priorite: 'normale' as const,
  },
  {
    ref: 'SF-2026-00472',
    type: 'Information incorrecte',
    zone: 'Diamniadio',
    date: '1 sept. 2026',
    statut: 'traite' as const,
    priorite: 'basse' as const,
  },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'overview' | 'signalements'>('overview');

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <Header variant="admin" />
      <div className="flex flex-1 overflow-hidden">
        <AdminSidebar />

        <div className="flex-1 overflow-y-auto">
          {/* Top bar */}
          <div className="bg-[var(--card)] border-b border-[var(--border)] px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
                Tableau de bord
              </h1>
              <p className="text-xs text-[var(--muted-foreground)]">Vue d'ensemble — Septembre 2026</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
                <Activity size={11} />
                Système opérationnel
              </span>
            </div>
          </div>

          <div className="p-6">
            {/* KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {kpis.map((k) => (
                <div key={k.label} className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-9 h-9 rounded-lg ${k.bg} flex items-center justify-center ${k.color}`}>
                      {k.icon}
                    </div>
                    <span className={`flex items-center gap-0.5 text-xs font-semibold ${k.positive ? 'text-green-600' : 'text-red-600'}`}>
                      {k.positive ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
                      {k.delta}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
                    {k.value}
                  </p>
                  <p className="text-xs text-[var(--foreground)] font-medium">{k.label}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{k.sub}</p>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
              {/* Area chart */}
              <div className="lg:col-span-2 bg-[var(--card)] border border-[var(--border)] rounded-lg p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
                      Activité mensuelle
                    </h3>
                    <p className="text-xs text-[var(--muted-foreground)]">Signalements et demandes — 6 derniers mois</p>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[var(--primary)]" />
                      Signalements
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#D97706]" />
                      Demandes
                    </span>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={180}>
                  <AreaChart data={areaData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="cS" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1B4332" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#1B4332" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="cD" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D97706" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#D97706" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis dataKey="mois" tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 6, fontSize: 12 }}
                    />
                    <Area type="monotone" dataKey="signalements" stroke="#1B4332" strokeWidth={2} fill="url(#cS)" />
                    <Area type="monotone" dataKey="demandes" stroke="#D97706" strokeWidth={2} fill="url(#cD)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Bar chart */}
              <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-5">
                <h3 className="text-sm font-semibold text-[var(--foreground)] font-[family-name:var(--font-heading)] mb-0.5">
                  Terrains par zone
                </h3>
                <p className="text-xs text-[var(--muted-foreground)] mb-4">Top 6 zones</p>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={barData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                    <YAxis dataKey="zone" type="category" tick={{ fontSize: 10, fill: 'var(--muted-foreground)', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} width={60} />
                    <Tooltip
                      contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 6, fontSize: 12 }}
                      formatter={(v) => [typeof v === 'number' ? v.toLocaleString('fr-FR') : v, 'Terrains']}
                    />
                    <Bar dataKey="terrains" fill="#1B4332" radius={[0, 3, 3, 0]} maxBarSize={14} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Taux de traitement */}
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-5 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
                  Taux de traitement des signalements
                </h3>
                <span className="text-xl font-bold text-[var(--primary)] font-[family-name:var(--font-heading)]">87%</span>
              </div>
              <div className="h-2 bg-[var(--muted)] rounded-full overflow-hidden">
                <div className="h-full bg-[var(--primary)] rounded-full" style={{ width: '87%' }} />
              </div>
              <div className="flex items-center justify-between mt-2 text-xs text-[var(--muted-foreground)]">
                <span>0</span>
                <span className="flex items-center gap-1 text-[var(--primary)]">
                  <TrendingUp size={11} />
                  +3 points vs mois précédent
                </span>
                <span>100%</span>
              </div>
            </div>

            {/* Signalements table */}
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
                <h3 className="text-sm font-semibold text-[var(--foreground)] font-[family-name:var(--font-heading)]">
                  Signalements récents
                </h3>
                <button
                  onClick={() => navigate('/admin/signalements')}
                  className="text-xs text-[var(--primary)] font-medium hover:underline"
                >
                  Voir tout
                </button>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--border)]">
                      {['Référence', 'Type', 'Zone', 'Date', 'Statut', 'Priorité', 'Action'].map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-left text-[10px] font-semibold text-[var(--muted-foreground)] uppercase tracking-wider font-[family-name:var(--font-data)]"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {signalements.map((s) => (
                      <tr
                        key={s.ref}
                        className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--muted)] transition-colors"
                      >
                        <td className="px-4 py-3">
                          <span className="text-xs font-[family-name:var(--font-data)] text-[var(--foreground)]">
                            {s.ref}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-[var(--foreground)]">{s.type}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-[var(--muted-foreground)]">{s.zone}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-xs text-[var(--muted-foreground)] font-[family-name:var(--font-data)]">
                            {s.date}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={s.statut} />
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={s.priorite} />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <button
                              title="Voir"
                              className="w-7 h-7 flex items-center justify-center rounded hover:bg-[var(--secondary)] text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                            >
                              <Eye size={13} />
                            </button>
                            <button
                              title="Traiter"
                              className="w-7 h-7 flex items-center justify-center rounded hover:bg-green-50 text-[var(--muted-foreground)] hover:text-green-600 transition-colors"
                            >
                              <CheckSquare size={13} />
                            </button>
                            <button
                              title="Plus"
                              className="w-7 h-7 flex items-center justify-center rounded hover:bg-[var(--muted)] text-[var(--muted-foreground)] transition-colors"
                            >
                              <MoreHorizontal size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
