import { PROFILE } from '@/data/profile';
import type { Lang } from '@/i18n/translations';
import { getProjectUrl } from '@/i18n/translations';

export interface TerminalProjectSummary {
  slugKey: string;
  title: string;
  category: string;
  year: string;
  stack: string[];
  repoUrl: string;
}

export type TerminalEffect =
  | { type: 'none' }
  | { type: 'clear' }
  | { type: 'close' }
  | { type: 'navigate'; url: string }
  | { type: 'theme'; value: 'dark' | 'light' }
  | { type: 'lang'; value: Lang }
  | { type: 'copy'; text: string };

export interface TerminalResult {
  lines: string[];
  effect?: TerminalEffect;
}

export const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'about',
  'stack',
  'projects',
  'open',
  'education',
  'contact',
  'cv',
  'demo gradient',
  'theme dark',
  'theme light',
  'lang es',
  'lang en',
  'clear',
  'exit',
] as const;

/**
 * Simulates real Batch Gradient Descent on a synthetic linear dataset y = 2.4x + 1.1
 * to showcase Diego's AI / numerical optimization background right inside the shell.
 */
export function runGradientDescentSimulation(
  learningRate = 0.08,
  epochs = 80
): { lines: string[]; finalWeight: number; finalBias: number; finalMse: number } {
  const xs = [0, 1, 2, 3, 4, 5];
  const ys = [1.1, 3.5, 5.9, 8.3, 10.7, 13.1];
  const n = xs.length;

  let w = 0.0;
  let b = 0.0;
  const snapshots: { epoch: number; w: number; b: number; mse: number }[] = [];

  const mse = (weight: number, bias: number) => {
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const diff = weight * xs[i] + bias - ys[i];
      sum += diff * diff;
    }
    return sum / n;
  };

  snapshots.push({ epoch: 0, w, b, mse: mse(w, b) });

  for (let epoch = 1; epoch <= epochs; epoch++) {
    let gradW = 0;
    let gradB = 0;
    for (let i = 0; i < n; i++) {
      const err = w * xs[i] + b - ys[i];
      gradW += err * xs[i];
      gradB += err;
    }
    w -= learningRate * ((2 / n) * gradW);
    b -= learningRate * ((2 / n) * gradB);

    if (epoch === 1 || epoch === 5 || epoch === 15 || epoch === 40 || epoch === epochs) {
      snapshots.push({ epoch, w, b, mse: mse(w, b) });
    }
  }

  const maxMse = snapshots[0].mse || 1;
  const lines: string[] = [
    '▶ Batch Gradient Descent Demo (target: y = 2.40x + 1.10, lr = ' + learningRate + ')',
    '─────────────────────────────────────────────────────────────────',
    'Epoch  |   w      |   b      |   MSE     | Loss curve',
    '─────────────────────────────────────────────────────────────────',
  ];

  for (const s of snapshots) {
    const barLen = Math.max(1, Math.round((s.mse / maxMse) * 20));
    const bar = '█'.repeat(barLen) + '░'.repeat(20 - barLen);
    lines.push(
      `${String(s.epoch).padStart(5, ' ')}  | ${s.w.toFixed(4).padStart(7, ' ')}  | ${s.b
        .toFixed(4)
        .padStart(7, ' ')}  | ${s.mse.toFixed(5).padStart(8, ' ')}  | ${bar}`
    );
  }

  const final = snapshots[snapshots.length - 1];
  lines.push('─────────────────────────────────────────────────────────────────');
  lines.push(
    `✓ Converged hypothesis: y_hat = ${final.w.toFixed(3)}x + ${final.b.toFixed(3)} (MSE=${final.mse.toFixed(5)})`
  );

  return {
    lines,
    finalWeight: final.w,
    finalBias: final.b,
    finalMse: final.mse,
  };
}

export function executeTerminalCommand(
  rawInput: string,
  lang: Lang,
  projects: TerminalProjectSummary[]
): TerminalResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { lines: [] };
  }

  const parts = trimmed.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const args = parts.slice(1);
  const isEs = lang === 'es';

  switch (cmd) {
    case 'help':
      return {
        lines: isEs
          ? [
              'Comandos disponibles:',
              '  whoami                  Resumen profesional y foco actual',
              '  about                   Bio técnica y filosofía de ingeniería',
              '  stack                   Tecnologías agrupadas por dominio',
              '  projects [--filter=x]   Lista los casos de estudio (ej. --filter=python)',
              '  open <slug|num>         Abre un caso de estudio (ej. open 1)',
              '  demo gradient           Ejecuta una simulación real de gradiente descendente',
              '  education               Formación universitaria e idiomas',
              '  contact                 Email (copia al portapapeles) y enlaces sociales',
              '  cv                      Abre el currículum imprimible',
              '  theme <dark|light>      Cambia el tema visual',
              '  lang <es|en>            Cambia el idioma (ES / EN)',
              '  clear / exit            Limpia la consola o cierra la terminal',
            ]
          : [
              'Available commands:',
              '  whoami                  Professional summary & current focus',
              '  about                   Engineering bio & technical philosophy',
              '  stack                   Technologies grouped by domain',
              '  projects [--filter=x]   List engineering case studies (e.g. --filter=python)',
              '  open <slug|num>         Open a case study page (e.g. open 1)',
              '  demo gradient           Run a live batch gradient descent simulation',
              '  education               Academic background & languages',
              '  contact                 Email (copied to clipboard) & social links',
              '  cv                      Open printable resume view',
              '  theme <dark|light>      Switch color theme',
              '  lang <es|en>            Switch language (ES / EN)',
              '  clear / exit            Clear output or close terminal',
            ],
      };

    case 'whoami':
      return {
        lines: [
          `${PROFILE.name} (@${PROFILE.handle})`,
          isEs
            ? 'Rol objetivo : Software Engineering · IA & Datos · Sistemas de Información'
            : 'Target role  : Software Engineering · AI & Data · Information Systems',
          `${isEs ? 'Ubicación    ' : 'Location     '}: ${PROFILE.location[lang]}`,
          `GitHub       : ${PROFILE.socials.github}`,
        ],
      };

    case 'about':
      return {
        lines: isEs
          ? [
              'Graduado en Ingeniería Informática (Sistemas de Información, UPO).',
              'Disfruto construyendo software limpio y entendiendo los fundamentos:',
              'desde algoritmos de ML en C puro hasta módulos ERP en Python/Odoo',
              'y sistemas web transaccionales con Java, Hibernate y SQL.',
            ]
          : [
              'Computer Engineering graduate (Information Systems, UPO).',
              'I build clean software systems while mastering the fundamentals:',
              'from scratch ML algorithms in pure C to Python/Odoo ERP modules',
              'and transactional web platforms with Java, Hibernate, and SQL.',
            ],
      };

    case 'stack':
      return {
        lines: PROFILE.stack.map(
          (cat) => `  [${cat.id.padEnd(15, ' ')}] ${cat.items.join(' · ')}`
        ),
      };

    case 'projects': {
      const filterArg = args.find((a) => a.startsWith('--filter='));
      const filter = filterArg ? filterArg.split('=')[1]?.toLowerCase() : '';
      const matched = filter
        ? projects.filter(
            (p) =>
              p.title.toLowerCase().includes(filter) ||
              p.category.toLowerCase().includes(filter) ||
              p.stack.some((s) => s.toLowerCase().includes(filter))
          )
        : projects;

      if (matched.length === 0) {
        return {
          lines: [
            isEs
              ? `No se encontraron proyectos con el filtro "${filter}".`
              : `No projects matched filter "${filter}".`,
          ],
        };
      }

      const lines = matched.map(
        (p, idx) =>
          `  [${idx + 1}] ${p.slugKey.padEnd(28, ' ')} (${p.year}) — ${p.title}\n      Stack: ${p.stack.join(', ')}`
      );
      lines.push(
        isEs
          ? '\nTip: usa "open 1" o "open <slug>" para abrir el caso de estudio completo.'
          : '\nTip: run "open 1" or "open <slug>" to open the full engineering case study.'
      );
      return { lines };
    }

    case 'open': {
      const target = args[0]?.toLowerCase();
      if (!target) {
        return {
          lines: [isEs ? 'Uso: open <slug|número>' : 'Usage: open <slug|number>'],
        };
      }
      const index = Number.parseInt(target, 10);
      const found =
        !Number.isNaN(index) && index >= 1 && index <= projects.length
          ? projects[index - 1]
          : projects.find((p) => p.slugKey.toLowerCase().includes(target));

      if (!found) {
        return {
          lines: [
            isEs
              ? `Proyecto "${target}" no encontrado. Escribe "projects" para ver la lista.`
              : `Project "${target}" not found. Type "projects" to list available slugs.`,
          ],
        };
      }

      const url = getProjectUrl(lang, found.slugKey);
      return {
        lines: [isEs ? `Abriendo ${found.title}...` : `Opening ${found.title}...`],
        effect: { type: 'navigate', url },
      };
    }

    case 'demo': {
      if (args[0]?.toLowerCase() === 'gradient') {
        const sim = runGradientDescentSimulation();
        return { lines: sim.lines };
      }
      return {
        lines: [
          isEs
            ? 'Demos disponibles: "demo gradient" (simulación de regresión lineal)'
            : 'Available demos: "demo gradient" (linear regression simulation)',
        ],
      };
    }

    case 'education': {
      const edu = PROFILE.education[0];
      return {
        lines: [
          `${edu.degree[lang]}`,
          `${edu.institution} (${edu.period})`,
          '',
          `${isEs ? 'Idiomas' : 'Languages'}: ${PROFILE.languages
            .map((l) => `${l.name[lang]} (${l.level[lang]})`)
            .join(' · ')}`,
        ],
      };
    }

    case 'contact':
      return {
        lines: [
          `Email    : ${PROFILE.email} ${isEs ? '(copiado al portapapeles)' : '(copied to clipboard)'}`,
          `GitHub   : ${PROFILE.socials.github}`,
          `LinkedIn : ${PROFILE.socials.linkedin}`,
          `X        : ${PROFILE.socials.x}`,
        ],
        effect: { type: 'copy', text: PROFILE.email },
      };

    case 'cv':
      return {
        lines: [isEs ? 'Abriendo vista de CV imprimible...' : 'Opening printable resume view...'],
        effect: { type: 'navigate', url: lang === 'en' ? '/en/cv/' : '/cv/' },
      };

    case 'theme': {
      const mode = args[0]?.toLowerCase();
      if (mode === 'dark' || mode === 'light') {
        return {
          lines: [
            isEs ? `Tema actualizado a "${mode}".` : `Theme switched to "${mode}".`,
          ],
          effect: { type: 'theme', value: mode },
        };
      }
      return {
        lines: [isEs ? 'Uso: theme <dark|light>' : 'Usage: theme <dark|light>'],
      };
    }

    case 'lang': {
      const next = args[0]?.toLowerCase();
      if (next === 'es' || next === 'en') {
        return {
          lines: [
            next === 'es' ? 'Cambiando idioma a Español...' : 'Switching language to English...',
          ],
          effect: { type: 'lang', value: next },
        };
      }
      return {
        lines: [isEs ? 'Uso: lang <es|en>' : 'Usage: lang <es|en>'],
      };
    }

    case 'clear':
      return { lines: [], effect: { type: 'clear' } };

    case 'exit':
    case 'quit':
      return { lines: [], effect: { type: 'close' } };

    default:
      return {
        lines: [
          isEs
            ? `Comando no reconocido: "${cmd}". Escribe "help" para ver las opciones.`
            : `Command not found: "${cmd}". Type "help" to see available commands.`,
        ],
      };
  }
}

export function getAutocompleteMatch(input: string): string | null {
  const clean = input.trim().toLowerCase();
  if (!clean) return null;
  const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(clean));
  return match ?? null;
}
