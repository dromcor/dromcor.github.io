import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  Globe,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal as TerminalIcon,
  X,
} from 'lucide-react';
import { PROFILE } from '@/data/profile';
import {
  getLocalizedPath,
  getProjectUrl,
  getTranslations,
  type Lang,
} from '@/i18n/translations';
import {
  executeTerminalCommand,
  getAutocompleteMatch,
  type TerminalProjectSummary,
} from '@/lib/terminalEngine';

interface DualModeShellProps {
  lang: Lang;
  alternateUrl: string;
  projects: TerminalProjectSummary[];
}

interface PaletteItem {
  id: string;
  group: 'navigation' | 'projects' | 'actions';
  label: string;
  hint?: string;
  keywords: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

interface TerminalEntry {
  id: number;
  command?: string;
  lines: string[];
}

export default function DualModeShell({
  lang,
  alternateUrl,
  projects,
}: DualModeShellProps) {
  const t = getTranslations(lang);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  // Terminal state
  const [termInput, setTermInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 0,
      lines: [
        'dromcor-shell v2.0 — Astro + TypeScript Dual Mode',
        t.terminal.welcome,
      ],
    },
  ]);

  const paletteInputRef = useRef<HTMLInputElement>(null);
  const termInputRef = useRef<HTMLInputElement>(null);
  const termScrollRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  const toggleTheme = (forced?: 'dark' | 'light') => {
    const isDark = document.documentElement.classList.contains('dark');
    const next = forced ?? (isDark ? 'light' : 'dark');
    document.documentElement.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem('theme', next);
    } catch {
      // ignore storage errors
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(t.contact.copied);
    } catch {
      showToast(PROFILE.email);
    }
  };

  // Global keyboard shortcuts & custom events
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTypingField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen(false);
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (!isTypingField && e.key === '`') {
        e.preventDefault();
        setPaletteOpen(false);
        setTerminalOpen((prev) => !prev);
        return;
      }

      if (e.key === 'Escape') {
        setPaletteOpen(false);
        setTerminalOpen(false);
      }
    };

    const onOpenPalette = () => {
      setTerminalOpen(false);
      setPaletteOpen(true);
    };

    const onOpenTerminal = () => {
      setPaletteOpen(false);
      setTerminalOpen(true);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('portfolio:open-palette', onOpenPalette);
    window.addEventListener('portfolio:open-terminal', onOpenTerminal);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('portfolio:open-palette', onOpenPalette);
      window.removeEventListener('portfolio:open-terminal', onOpenTerminal);
    };
  }, []);

  useEffect(() => {
    if (paletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => paletteInputRef.current?.focus(), 20);
    }
  }, [paletteOpen]);

  useEffect(() => {
    if (terminalOpen) {
      window.setTimeout(() => termInputRef.current?.focus(), 20);
    }
  }, [terminalOpen]);

  useEffect(() => {
    if (termScrollRef.current) {
      termScrollRef.current.scrollTop = termScrollRef.current.scrollHeight;
    }
  }, [entries, terminalOpen]);

  const homeBase = getLocalizedPath(lang, '/');
  const cvPath = getLocalizedPath(lang, '/cv/');

  const items: PaletteItem[] = useMemo(() => {
    const navItems: PaletteItem[] = [
      {
        id: 'nav-about',
        group: 'navigation',
        label: t.nav.about,
        hint: '#about',
        keywords: 'sobre mi about bio perfil',
        icon: <ArrowRight className="h-4 w-4" />,
        onSelect: () => {
          setPaletteOpen(false);
          window.location.href = `${homeBase}#about`;
        },
      },
      {
        id: 'nav-projects',
        group: 'navigation',
        label: t.nav.projects,
        hint: '#projects',
        keywords: 'proyectos case studies casos estudio',
        icon: <Code2 className="h-4 w-4" />,
        onSelect: () => {
          setPaletteOpen(false);
          window.location.href = `${homeBase}#projects`;
        },
      },
      {
        id: 'nav-stack',
        group: 'navigation',
        label: t.nav.stack,
        hint: '#stack',
        keywords: 'stack tech python java c sql astro typescript',
        icon: <Sparkles className="h-4 w-4" />,
        onSelect: () => {
          setPaletteOpen(false);
          window.location.href = `${homeBase}#stack`;
        },
      },
      {
        id: 'nav-contact',
        group: 'navigation',
        label: t.nav.contact,
        hint: '#contact',
        keywords: 'contacto email mensaje hire',
        icon: <ArrowRight className="h-4 w-4" />,
        onSelect: () => {
          setPaletteOpen(false);
          window.location.href = `${homeBase}#contact`;
        },
      },
    ];

    const projectItems: PaletteItem[] = projects.map((project) => ({
      id: `proj-${project.slugKey}`,
      group: 'projects',
      label: project.title,
      hint: project.category,
      keywords: `${project.title} ${project.category} ${project.stack.join(' ')}`,
      icon: <Code2 className="h-4 w-4 text-emerald-500" />,
      onSelect: () => {
        setPaletteOpen(false);
        window.location.href = getProjectUrl(lang, project.slugKey);
      },
    }));

    const actionItems: PaletteItem[] = [
      {
        id: 'act-terminal',
        group: 'actions',
        label: t.commandPalette.actions.openTerminal,
        hint: '`',
        keywords: 'terminal shell cli console demo gradient',
        icon: <TerminalIcon className="h-4 w-4 text-emerald-500" />,
        onSelect: () => {
          setPaletteOpen(false);
          setTerminalOpen(true);
        },
      },
      {
        id: 'act-theme',
        group: 'actions',
        label: t.commandPalette.actions.toggleTheme,
        keywords: 'theme dark light modo oscuro claro',
        icon: (
          <span className="inline-flex">
            <Sun className="hidden dark:block h-4 w-4" />
            <Moon className="block dark:hidden h-4 w-4" />
          </span>
        ),
        onSelect: () => {
          toggleTheme();
          setPaletteOpen(false);
        },
      },
      {
        id: 'act-lang',
        group: 'actions',
        label: t.commandPalette.actions.switchLang,
        hint: lang === 'es' ? 'EN' : 'ES',
        keywords: 'language idioma english spanish es en',
        icon: <Globe className="h-4 w-4" />,
        onSelect: () => {
          setPaletteOpen(false);
          window.location.href = alternateUrl;
        },
      },
      {
        id: 'act-email',
        group: 'actions',
        label: t.commandPalette.actions.copyEmail,
        hint: PROFILE.email,
        keywords: 'copy email correo mail contact',
        icon: <Copy className="h-4 w-4" />,
        onSelect: () => {
          void copyEmail();
          setPaletteOpen(false);
        },
      },
      {
        id: 'act-cv',
        group: 'actions',
        label: t.commandPalette.actions.openCv,
        hint: 'PDF',
        keywords: 'cv resume curriculum pdf print',
        icon: <FileText className="h-4 w-4" />,
        onSelect: () => {
          setPaletteOpen(false);
          window.location.href = cvPath;
        },
      },
      {
        id: 'act-github',
        group: 'actions',
        label: t.commandPalette.actions.openGithub,
        hint: '@dromcor',
        keywords: 'github code repos source',
        icon: <ExternalLink className="h-4 w-4" />,
        onSelect: () => {
          setPaletteOpen(false);
          window.open(PROFILE.socials.github, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    return [...projectItems, ...actionItems, ...navItems];
  }, [alternateUrl, cvPath, homeBase, lang, projects, t]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handlePaletteKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filteredItems.length > 0 ? (prev + 1) % filteredItems.length : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filteredItems.length > 0
          ? (prev - 1 + filteredItems.length) % filteredItems.length
          : 0
      );
    } else if (e.key === 'Enter' && filteredItems[selectedIndex]) {
      e.preventDefault();
      filteredItems[selectedIndex].onSelect();
    }
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const result = executeTerminalCommand(trimmed, lang, projects);
    setHistory((prev) => [trimmed, ...prev.slice(0, 24)]);
    setHistoryIndex(-1);
    setTermInput('');

    if (result.effect?.type === 'clear') {
      setEntries([]);
      return;
    }

    if (result.effect?.type === 'close') {
      setTerminalOpen(false);
      return;
    }

    setEntries((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        command: trimmed,
        lines: result.lines,
      },
    ]);

    if (result.effect?.type === 'theme') {
      toggleTheme(result.effect.value);
    } else if (result.effect?.type === 'copy') {
      void copyEmail();
    } else if (result.effect?.type === 'lang') {
      const targetUrl =
        result.effect.value === lang ? window.location.pathname : alternateUrl;
      window.setTimeout(() => {
        window.location.href = targetUrl;
      }, 350);
    } else if (result.effect?.type === 'navigate') {
      const url = result.effect.url;
      window.setTimeout(() => {
        window.location.href = url;
      }, 350);
    }
  };

  const handleTerminalKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(termInput);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(historyIndex + 1, history.length - 1);
        setHistoryIndex(nextIdx);
        setTermInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setTermInput(history[nextIdx]);
      } else {
        setHistoryIndex(-1);
        setTermInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = getAutocompleteMatch(termInput);
      if (match) setTermInput(match);
    }
  };

  const quickChips = ['whoami', 'projects', 'demo gradient', 'stack', 'help'];

  return (
    <>
      {/* Toast feedback */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-60 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-zinc-900 px-4 py-2.5 text-xs font-medium text-emerald-300 shadow-lg"
        >
          <Check className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Command Palette Modal */}
      {paletteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm p-4 pt-[12vh]"
          onClick={() => setPaletteOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handlePaletteKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 px-4 py-3">
              <Search className="h-4 w-4 text-zinc-400 shrink-0" />
              <input
                ref={paletteInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.commandPalette.placeholder}
                className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                aria-label="Close command palette"
                className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <p className="py-10 text-center text-sm text-zinc-500">
                  {t.commandPalette.noResults}
                </p>
              ) : (
                (['projects', 'actions', 'navigation'] as const).map((group) => {
                  const groupItems = filteredItems.filter((i) => i.group === group);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        {t.commandPalette.groups[group]}
                      </div>
                      {groupItems.map((item) => {
                        const globalIdx = filteredItems.findIndex(
                          (fi) => fi.id === item.id
                        );
                        const active = globalIdx === selectedIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setSelectedIndex(globalIdx)}
                            onClick={item.onSelect}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                              active
                                ? 'bg-emerald-500/12 text-zinc-950 dark:text-white'
                                : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                            }`}
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <span className="text-zinc-500 dark:text-zinc-400 shrink-0">
                                {item.icon}
                              </span>
                              <span className="truncate font-medium">{item.label}</span>
                            </span>
                            {item.hint && (
                              <span className="shrink-0 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                                {item.hint}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-4 py-2 font-mono text-[11px] text-zinc-500">
              <span>{t.commandPalette.footerHint}</span>
              <span className="text-emerald-600 dark:text-emerald-400">Dual Mode</span>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Terminal Modal */}
      {terminalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Engineering Terminal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-3 sm:p-6"
          onClick={() => setTerminalOpen(false)}
        >
          <div
            className="flex h-[78vh] max-h-[620px] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#0b0c10] text-zinc-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Window Header */}
            <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono text-xs text-zinc-400">
                  {t.terminal.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setTerminalOpen(false)}
                aria-label="Close terminal"
                className="rounded-md p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick command chips */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-zinc-800/80 bg-zinc-900/50 px-4 py-2">
              {quickChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => runCommand(chip)}
                  className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-emerald-400 hover:border-emerald-500/60 hover:bg-emerald-500/10 transition-colors cursor-pointer"
                >
                  $ {chip}
                </button>
              ))}
            </div>

            {/* Output Scroll Area */}
            <div
              ref={termScrollRef}
              onClick={() => termInputRef.current?.focus()}
              className="flex-1 overflow-y-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed space-y-3"
            >
              {entries.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  {entry.command && (
                    <div className="flex items-center gap-2 text-zinc-100">
                      <span className="text-emerald-400 select-none">dromcor@dev:~$</span>
                      <span>{entry.command}</span>
                    </div>
                  )}
                  <pre className="whitespace-pre-wrap break-words text-zinc-300 font-mono">
                    {entry.lines.join('\n')}
                  </pre>
                </div>
              ))}
            </div>

            {/* Command Input */}
            <div className="border-t border-zinc-800 bg-zinc-950 px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs sm:text-sm">
                <span className="text-emerald-400 select-none shrink-0">
                  dromcor@dev:~$
                </span>
                <input
                  ref={termInputRef}
                  type="text"
                  value={termInput}
                  onChange={(e) => setTermInput(e.target.value)}
                  onKeyDown={handleTerminalKeyDown}
                  placeholder={t.terminal.placeholder}
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full bg-transparent text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
                />
              </div>
              <div className="mt-1.5 font-mono text-[10px] text-zinc-500">
                {t.terminal.hint}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
