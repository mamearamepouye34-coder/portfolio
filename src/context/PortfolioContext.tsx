import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_PORTFOLIO_STATE,
  type ExpertiseItem,
  type PortfolioSettings,
  type PortfolioState,
  type ProjectItem,
} from '../data/portfolio';
import { FONT_OPTIONS, getContrastForeground, hexToRgba } from '../data/themes';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const LOCAL_STORAGE_KEY = 'mame_arame_portfolio_state_v3';

interface PortfolioContextValue {
  state: PortfolioState;
  loading: boolean;
  supabaseReady: boolean;
  refresh: () => Promise<void>;
  updateSettings: (partial: Partial<PortfolioSettings>) => Promise<void>;
  saveProject: (project: Omit<ProjectItem, 'index'>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  saveExpertise: (expertise: { id?: string; title: string; tag: string; sortOrder: number }) => Promise<void>;
  deleteExpertise: (id: string) => Promise<void>;
  uploadMedia: (file: File, folder: 'portrait' | 'projects' | 'cv') => Promise<string>;
  resetLocalPreview: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function formatIndex(idx: number): string {
  return String(idx + 1).padStart(2, '0');
}

function reindexExpertises(items: ExpertiseItem[]): ExpertiseItem[] {
  return [...items]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((item, idx) => ({ ...item, index: formatIndex(idx) }));
}

function reindexProjects(items: ProjectItem[]): ProjectItem[] {
  return [...items]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((item, idx) => ({ ...item, index: formatIndex(idx) }));
}

function readLocalState(): PortfolioState {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_STATE;
    const parsed = JSON.parse(raw) as Partial<PortfolioState>;
    return {
      settings: { ...DEFAULT_PORTFOLIO_STATE.settings, ...(parsed.settings ?? {}) },
      expertises: reindexExpertises(parsed.expertises ?? DEFAULT_PORTFOLIO_STATE.expertises),
      projects: reindexProjects(parsed.projects ?? DEFAULT_PORTFOLIO_STATE.projects),
    };
  } catch {
    return DEFAULT_PORTFOLIO_STATE;
  }
}

function persistLocalState(next: PortfolioState) {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function loadGoogleFonts(fontNames: string[]) {
  const unique = Array.from(new Set(fontNames.filter(Boolean)));
  const families = unique
    .map((name) => {
      const option = FONT_OPTIONS.find((f) => f.name === name);
      const weights = option?.weights ?? '300;400;500;600;700;800';
      return `family=${encodeURIComponent(name)}:wght@${weights}`;
    })
    .join('&');

  if (!families) return;

  const href = `https://fonts.googleapis.com/css2?${families}&display=swap`;
  let linkEl = document.getElementById('dynamic-portfolio-fonts') as HTMLLinkElement | null;
  if (!linkEl) {
    linkEl = document.createElement('link');
    linkEl.id = 'dynamic-portfolio-fonts';
    linkEl.rel = 'stylesheet';
    document.head.appendChild(linkEl);
  }
  if (linkEl.href !== href) {
    linkEl.href = href;
  }
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PortfolioState>(() =>
    isSupabaseConfigured ? DEFAULT_PORTFOLIO_STATE : readLocalState()
  );
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  const refresh = useCallback(async () => {
    if (!supabase) {
      setState(readLocalState());
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const [settingsRes, projectsRes, expertisesRes] = await Promise.all([
        supabase.from('portfolio_settings').select('*').eq('id', 'default').maybeSingle(),
        supabase.from('portfolio_projects').select('*').order('sort_order', { ascending: true }),
        supabase.from('portfolio_expertises').select('*').order('sort_order', { ascending: true }),
      ]);

      const d = DEFAULT_PORTFOLIO_STATE.settings;
      const row = settingsRes.data as Record<string, unknown> | null;

      const nextSettings: PortfolioSettings = row
        ? {
            firstName: (row.first_name as string) ?? d.firstName,
            lastName: (row.last_name as string) ?? d.lastName,
            roleLabel: (row.role_label as string) ?? d.roleLabel,
            heroHeadline: (row.hero_headline as string) ?? d.heroHeadline,
            marqueeWords: (row.marquee_words as string[]) ?? d.marqueeWords,
            aboutStatement:
              row.about_statement &&
              !String(row.about_statement).startsWith(
                'Allier sensibilité graphique et culture digitale'
              )
                ? (row.about_statement as string)
                : d.aboutStatement,
            bioParagraphs:
              Array.isArray(row.bio_paragraphs) &&
              (row.bio_paragraphs as string[]).length > 0 &&
              !String((row.bio_paragraphs as string[])[0]).startsWith(
                'Actuellement assistante digitale en formation'
              )
                ? (row.bio_paragraphs as string[])
                : d.bioParagraphs,
            portraitImage: (row.portrait_image as string) ?? d.portraitImage,
            portraitCaption: (row.portrait_caption as string) ?? d.portraitCaption,
            cvUrl: (row.cv_url as string) ?? d.cvUrl,
            cvLabel: (row.cv_label as string) ?? d.cvLabel,
            statementQuote: (row.statement_quote as string) ?? d.statementQuote,
            contactHeadline: (row.contact_headline as string) ?? d.contactHeadline,
            contactEmail: (row.contact_email as string) ?? d.contactEmail,
            contactCtaLabel: (row.contact_cta_label as string) ?? d.contactCtaLabel,
            socials: (row.socials as PortfolioSettings['socials']) ?? d.socials,
            fontHeading: (row.font_heading as string) ?? d.fontHeading,
            fontBody: (row.font_body as string) ?? d.fontBody,
            paletteId: (row.palette_id as string) ?? d.paletteId,
            colorBg: (row.color_bg as string) ?? d.colorBg,
            colorFg: (row.color_fg as string) ?? d.colorFg,
            colorAccent: (row.color_accent as string) ?? d.colorAccent,
          }
        : d;

      const projectRows = (projectsRes.data ?? []) as Array<Record<string, unknown>>;
      const nextProjects: ProjectItem[] =
        projectRows.length > 0
          ? reindexProjects(
              projectRows.map((p, idx) => {
                const id = String(p.id);
                const fallback = DEFAULT_PORTFOLIO_STATE.projects.find((d) => d.id === id);
                const dbImage = String(p.image ?? '').trim();
                const dbGallery = Array.isArray(p.gallery)
                  ? (p.gallery as string[]).filter((g) => Boolean(g && g.trim()))
                  : [];
                const isStalePharmaTest =
                  id === 'pharma-plus' &&
                  (dbImage.includes('1797031527188-2eywk0.jpg') ||
                    dbImage.includes('1797031149284-028aeu.png'));
                const useFallbackMedia =
                  Boolean(fallback) && ((!dbImage && dbGallery.length === 0) || isStalePharmaTest);

                return {
                  id,
                  index: formatIndex(idx),
                  sortOrder: Number(p.sort_order ?? idx + 1),
                  title: String(p.title ?? ''),
                  category: String(p.category ?? ''),
                  shortDescription: String(p.short_description ?? ''),
                  image: useFallbackMedia ? fallback!.image : dbImage,
                  aspect: useFallbackMedia
                    ? fallback!.aspect
                    : ((p.aspect as 'landscape' | 'portrait' | 'square') ?? 'landscape'),
                  gallery: useFallbackMedia
                    ? fallback!.gallery
                    : Array.isArray(p.gallery)
                      ? (p.gallery as string[])
                      : ['', ''],
                  editorialNote: useFallbackMedia
                    ? fallback!.editorialNote
                    : String(p.editorial_note ?? ''),
                  meta: {
                    context: useFallbackMedia ? fallback!.meta.context : String(p.context ?? ''),
                    deliverables: useFallbackMedia
                      ? fallback!.meta.deliverables
                      : Array.isArray(p.deliverables)
                        ? (p.deliverables as string[])
                        : [],
                  },
                };
              })
            )
          : DEFAULT_PORTFOLIO_STATE.projects;

      const expertiseRows = (expertisesRes.data ?? []) as Array<Record<string, unknown>>;
      const nextExpertises: ExpertiseItem[] =
        expertiseRows.length > 0
          ? reindexExpertises(
              expertiseRows.map((e, idx) => ({
                id: String(e.id),
                index: formatIndex(idx),
                sortOrder: Number(e.sort_order ?? idx + 1),
                title: String(e.title ?? ''),
                tag: String(e.tag ?? ''),
              }))
            )
          : DEFAULT_PORTFOLIO_STATE.expertises;

      setState({
        settings: nextSettings,
        projects: nextProjects,
        expertises: nextExpertises,
      });
    } catch {
      setState(readLocalState());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  // Apply dynamic colors & Google Fonts to document root
  useEffect(() => {
    const { settings } = state;
    const root = document.documentElement;
    const accentFg = getContrastForeground(settings.colorAccent);

    const isDarkBg = getContrastForeground(settings.colorBg) === '#FFFFFF';
    root.style.setProperty('--pf-bg', settings.colorBg);
    root.style.setProperty('--pf-fg', settings.colorFg);
    root.style.setProperty('--pf-display', isDarkBg ? '#F05252' : '#D92D20');
    root.style.setProperty('--pf-accent', settings.colorAccent);
    root.style.setProperty('--pf-accent-fg', accentFg);
    root.style.setProperty('--pf-border', hexToRgba(settings.colorFg, 0.12));
    root.style.setProperty('--pf-muted', hexToRgba(settings.colorFg, 0.62));
    root.style.setProperty('--background', settings.colorBg);
    root.style.setProperty('--foreground', settings.colorFg);
    root.style.setProperty('--accent', settings.colorAccent);
    root.style.setProperty('--font-heading', `'${settings.fontHeading}', sans-serif`);
    root.style.setProperty('--font-body', `'${settings.fontBody}', sans-serif`);

    loadGoogleFonts([settings.fontHeading, settings.fontBody]);
    document.title = `${settings.firstName} ${settings.lastName} — Portfolio`;
  }, [state]);

  const updateSettings = useCallback(async (partial: Partial<PortfolioSettings>) => {
    setState((prev) => {
      const nextSettings = { ...prev.settings, ...partial };
      const next = { ...prev, settings: nextSettings };
      if (!supabase) persistLocalState(next);
      return next;
    });

    if (!supabase) return;

    const merged = { ...state.settings, ...partial };
    const { error } = await supabase.from('portfolio_settings').upsert(
      {
        id: 'default',
        first_name: merged.firstName,
        last_name: merged.lastName,
        role_label: merged.roleLabel,
        hero_headline: merged.heroHeadline,
        marquee_words: merged.marqueeWords,
        about_statement: merged.aboutStatement,
        bio_paragraphs: merged.bioParagraphs,
        portrait_image: merged.portraitImage,
        portrait_caption: merged.portraitCaption,
        cv_url: merged.cvUrl,
        cv_label: merged.cvLabel,
        statement_quote: merged.statementQuote,
        contact_headline: merged.contactHeadline,
        contact_email: merged.contactEmail,
        contact_cta_label: merged.contactCtaLabel,
        socials: merged.socials,
        font_heading: merged.fontHeading,
        font_body: merged.fontBody,
        palette_id: merged.paletteId,
        color_bg: merged.colorBg,
        color_fg: merged.colorFg,
        color_accent: merged.colorAccent,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );
    if (error) throw new Error(error.message);
  }, [state.settings]);

  const saveProject = useCallback(async (project: Omit<ProjectItem, 'index'>) => {
    setState((prev) => {
      const exists = prev.projects.some((p) => p.id === project.id);
      const list = exists
        ? prev.projects.map((p) => (p.id === project.id ? { ...project, index: p.index } : p))
        : [...prev.projects, { ...project, index: formatIndex(prev.projects.length) }];
      const next = { ...prev, projects: reindexProjects(list) };
      if (!supabase) persistLocalState(next);
      return next;
    });

    if (!supabase) return;

    const { error } = await supabase.from('portfolio_projects').upsert(
      {
        id: project.id,
        sort_order: project.sortOrder,
        title: project.title,
        category: project.category,
        short_description: project.shortDescription,
        image: project.image,
        aspect: project.aspect,
        gallery: project.gallery,
        editorial_note: project.editorialNote,
        context: project.meta.context,
        deliverables: project.meta.deliverables,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );
    if (error) throw new Error(error.message);
  }, []);

  const deleteProject = useCallback(async (id: string) => {
    setState((prev) => {
      const next = {
        ...prev,
        projects: reindexProjects(prev.projects.filter((p) => p.id !== id)),
      };
      if (!supabase) persistLocalState(next);
      return next;
    });

    if (!supabase) return;

    const { error } = await supabase.from('portfolio_projects').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }, []);

  const saveExpertise = useCallback(
    async (expertise: { id?: string; title: string; tag: string; sortOrder: number }) => {
      if (!supabase) {
        setState((prev) => {
          const itemId = expertise.id || `exp-${Date.now()}`;
          const exists = prev.expertises.some((e) => e.id === itemId);
          const list = exists
            ? prev.expertises.map((e) =>
                e.id === itemId ? { ...e, ...expertise, id: itemId } : e
              )
            : [
                ...prev.expertises,
                {
                  id: itemId,
                  index: formatIndex(prev.expertises.length),
                  sortOrder: expertise.sortOrder,
                  title: expertise.title,
                  tag: expertise.tag,
                },
              ];
          const next = { ...prev, expertises: reindexExpertises(list) };
          persistLocalState(next);
          return next;
        });
        return;
      }

      if (expertise.id && !expertise.id.startsWith('exp-')) {
        const { error } = await supabase
          .from('portfolio_expertises')
          .update({
            title: expertise.title,
            tag: expertise.tag,
            sort_order: expertise.sortOrder,
          })
          .eq('id', expertise.id);
        if (error) throw new Error(error.message);
      } else {
        const { error } = await supabase.from('portfolio_expertises').insert({
          title: expertise.title,
          tag: expertise.tag,
          sort_order: expertise.sortOrder,
        });
        if (error) throw new Error(error.message);
      }

      await refresh();
    },
    [refresh]
  );

  const deleteExpertise = useCallback(async (id: string) => {
    setState((prev) => {
      const next = {
        ...prev,
        expertises: reindexExpertises(prev.expertises.filter((e) => e.id !== id)),
      };
      if (!supabase) persistLocalState(next);
      return next;
    });

    if (!supabase || id.startsWith('exp-')) return;

    const { error } = await supabase.from('portfolio_expertises').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }, []);

  const uploadMedia = useCallback(
    async (file: File, folder: 'portrait' | 'projects' | 'cv'): Promise<string> => {
      if (!supabase) {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error('Impossible de lire le fichier image.'));
          reader.readAsDataURL(file);
        });
      }

      const ext = file.name.split('.').pop() || 'jpg';
      const safeName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage
        .from('portfolio-media')
        .upload(safeName, file, { upsert: true, cacheControl: '3600' });

      if (error) throw new Error(error.message);

      const { data } = supabase.storage.from('portfolio-media').getPublicUrl(safeName);
      return data.publicUrl;
    },
    []
  );

  const resetLocalPreview = useCallback(() => {
    window.localStorage.removeItem(LOCAL_STORAGE_KEY);
    setState(DEFAULT_PORTFOLIO_STATE);
  }, []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      state,
      loading,
      supabaseReady: isSupabaseConfigured,
      refresh,
      updateSettings,
      saveProject,
      deleteProject,
      saveExpertise,
      deleteExpertise,
      uploadMedia,
      resetLocalPreview,
    }),
    [
      state,
      loading,
      refresh,
      updateSettings,
      saveProject,
      deleteProject,
      saveExpertise,
      deleteExpertise,
      uploadMedia,
      resetLocalPreview,
    ]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio doit être utilisé à l’intérieur de PortfolioProvider.');
  }
  return ctx;
}
