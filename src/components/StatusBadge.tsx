import { CheckCircle, Clock, AlertTriangle, XCircle, Info, Loader } from 'lucide-react';

type Status =
  | 'recu'
  | 'en_cours'
  | 'complement'
  | 'traite'
  | 'disponible'
  | 'incomplet'
  | 'alerte'
  | 'haute'
  | 'normale'
  | 'basse'
  | 'actif'
  | 'inactif';

const config: Record<Status, { label: string; icon: React.ReactNode; bg: string; text: string; border: string }> = {
  recu: {
    label: 'Reçu',
    icon: <CheckCircle size={12} />,
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
  },
  en_cours: {
    label: 'En cours',
    icon: <Loader size={12} />,
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
  },
  complement: {
    label: 'Complément requis',
    icon: <AlertTriangle size={12} />,
    bg: 'bg-orange-50',
    text: 'text-orange-700',
    border: 'border-orange-200',
  },
  traite: {
    label: 'Traité',
    icon: <CheckCircle size={12} />,
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200',
  },
  disponible: {
    label: 'Informations disponibles',
    icon: <Info size={12} />,
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200',
  },
  incomplet: {
    label: 'Informations incomplètes',
    icon: <AlertTriangle size={12} />,
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
  },
  alerte: {
    label: 'Signalement actif',
    icon: <XCircle size={12} />,
    bg: 'bg-red-50',
    text: 'text-red-700',
    border: 'border-red-200',
  },
  haute: {
    label: 'Priorité haute',
    icon: <AlertTriangle size={12} />,
    bg: 'bg-red-50',
    text: 'text-red-700',
    border: 'border-red-200',
  },
  normale: {
    label: 'Priorité normale',
    icon: <Clock size={12} />,
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
  },
  basse: {
    label: 'Priorité basse',
    icon: <Info size={12} />,
    bg: 'bg-gray-50',
    text: 'text-gray-600',
    border: 'border-gray-200',
  },
  actif: {
    label: 'Actif',
    icon: <CheckCircle size={12} />,
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200',
  },
  inactif: {
    label: 'Inactif',
    icon: <XCircle size={12} />,
    bg: 'bg-gray-50',
    text: 'text-gray-500',
    border: 'border-gray-200',
  },
};

interface StatusBadgeProps {
  status: Status;
  customLabel?: string;
}

export default function StatusBadge({ status, customLabel }: StatusBadgeProps) {
  const c = config[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border font-[family-name:var(--font-data)] ${c.bg} ${c.text} ${c.border}`}
    >
      {c.icon}
      {customLabel ?? c.label}
    </span>
  );
}
