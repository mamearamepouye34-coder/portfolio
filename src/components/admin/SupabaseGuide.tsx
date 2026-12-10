import { useState } from 'react';
import { Check, Copy, Database, RotateCcw } from 'lucide-react';
import schemaSql from '../../../supabase/schema.sql?raw';
import { usePortfolio } from '../../context/PortfolioContext';

export default function SupabaseGuide() {
  const { supabaseReady, resetLocalPreview } = usePortfolio();
  const [copiedSql, setCopiedSql] = useState(false);
  const [copiedEnv, setCopiedEnv] = useState(false);

  const envSample = `VITE_SUPABASE_URL=https://votre-projet.supabase.co\nVITE_SUPABASE_ANON_KEY=votre-cle-anon-publique`;

  const copyText = async (text: string, type: 'sql' | 'env') => {
    await navigator.clipboard.writeText(text);
    if (type === 'sql') {
      setCopiedSql(true);
      window.setTimeout(() => setCopiedSql(false), 2000);
    } else {
      setCopiedEnv(true);
      window.setTimeout(() => setCopiedEnv(false), 2000);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <Database className="h-5 w-5 text-[var(--pf-accent)]" />
          <div>
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight">
              Configuration Supabase
            </h2>
            <p className="text-sm text-[var(--pf-muted)]">
              Statut actuel :{' '}
              <strong className={supabaseReady ? 'text-emerald-600' : 'text-[var(--pf-fg)]'}>
                {supabaseReady
                  ? 'Connecté à Supabase (persistance active)'
                  : 'Mode aperçu local (en attente de vos clés .env.local)'}
              </strong>
            </p>
          </div>
        </div>

        {!supabaseReady && (
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Réinitialiser les modifications locales par défaut ?')) {
                resetLocalPreview();
              }
            }}
            className="inline-flex items-center gap-2 border border-[var(--pf-border)] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] hover:border-[var(--pf-accent)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Réinitialiser l&apos;aperçu local</span>
          </button>
        )}
      </div>

      <div className="space-y-6 border border-[var(--pf-border)] p-6">
        <div>
          <h3 className="font-[family-name:var(--font-heading)] text-base font-bold">
            1. Créer le fichier <code>.env.local</code> à la racine
          </h3>
          <p className="mt-1 text-xs text-[var(--pf-muted)]">
            Récupérez l&apos;URL et la clé <code>anon public</code> dans Supabase &rsaquo; Project
            Settings &rsaquo; API, puis redémarrez le serveur Vite.
          </p>
          <div className="relative mt-3 border border-[var(--pf-border)] bg-[var(--pf-fg)]/5 p-4 font-mono text-xs">
            <pre className="overflow-x-auto">{envSample}</pre>
            <button
              type="button"
              onClick={() => void copyText(envSample, 'env')}
              className="absolute right-3 top-3 inline-flex items-center gap-1.5 border border-[var(--pf-border)] bg-[var(--pf-bg)] px-2.5 py-1 text-[11px]"
            >
              {copiedEnv ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              <span>{copiedEnv ? 'Copié' : 'Copier'}</span>
            </button>
          </div>
        </div>

        <div>
          <h3 className="font-[family-name:var(--font-heading)] text-base font-bold">
            2. Exécuter le script SQL dans Supabase &rsaquo; SQL Editor
          </h3>
          <p className="mt-1 text-xs text-[var(--pf-muted)]">
            Ce script crée les tables <code>portfolio_settings</code>,{' '}
            <code>portfolio_projects</code>, <code>portfolio_expertises</code>, les politiques de
            sécurité RLS et le bucket de stockage <code>portfolio-media</code>.
          </p>
          <div className="relative mt-3 border border-[var(--pf-border)] bg-[var(--pf-fg)]/5 p-4 font-mono text-xs">
            <pre className="max-h-72 overflow-auto">{schemaSql}</pre>
            <button
              type="button"
              onClick={() => void copyText(schemaSql, 'sql')}
              className="absolute right-4 top-3 inline-flex items-center gap-1.5 border border-[var(--pf-border)] bg-[var(--pf-bg)] px-3 py-1.5 text-[11px]"
            >
              {copiedSql ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              <span>{copiedSql ? 'SQL copié' : 'Copier le SQL'}</span>
            </button>
          </div>
        </div>

        <div>
          <h3 className="font-[family-name:var(--font-heading)] text-base font-bold">
            3. Créer votre compte administrateur
          </h3>
          <p className="mt-1 text-xs text-[var(--pf-muted)]">
            Dans Supabase &rsaquo; Authentication &rsaquo; Users &rsaquo; Add user, créez un compte
            avec votre e-mail et un mot de passe pour vous connecter à <code>/admin</code>.
          </p>
        </div>
      </div>
    </div>
  );
}
