import { describe, expect, it } from 'vitest';
import {
  executeTerminalCommand,
  getAutocompleteMatch,
  runGradientDescentSimulation,
  type TerminalProjectSummary,
} from '@/lib/terminalEngine';
import { getLocalizedPath, getProjectUrl } from '@/i18n/translations';

const MOCK_PROJECTS: TerminalProjectSummary[] = [
  {
    slugKey: 'ai-linear-regression-c',
    title: 'Regresión Lineal en C',
    category: 'IA & Sistemas',
    year: '2025',
    stack: ['C', 'Gradient Descent'],
    repoUrl: 'https://github.com/dromcor/TRABAJO-SD',
  },
  {
    slugKey: 'odoo-fitness-erp',
    title: 'UPOFitness en Odoo',
    category: 'ERP & Backend',
    year: '2025',
    stack: ['Python', 'Odoo ORM', 'PostgreSQL'],
    repoUrl: 'https://github.com/mvidcar/TSI---UPOFITNESS',
  },
];

describe('terminalEngine', () => {
  it('returns localized help text in Spanish and English', () => {
    const es = executeTerminalCommand('help', 'es', MOCK_PROJECTS);
    const en = executeTerminalCommand('help', 'en', MOCK_PROJECTS);
    expect(es.lines[0]).toContain('Comandos disponibles');
    expect(en.lines[0]).toContain('Available commands');
  });

  it('filters projects by stack keyword', () => {
    const res = executeTerminalCommand('projects --filter=python', 'es', MOCK_PROJECTS);
    const joined = res.lines.join('\n');
    expect(joined).toContain('odoo-fitness-erp');
    expect(joined).not.toContain('ai-linear-regression-c');
  });

  it('navigates to case study by numeric index or slug', () => {
    const byNum = executeTerminalCommand('open 1', 'es', MOCK_PROJECTS);
    expect(byNum.effect).toEqual({
      type: 'navigate',
      url: '/proyectos/ai-linear-regression-c/',
    });

    const bySlug = executeTerminalCommand('open odoo', 'en', MOCK_PROJECTS);
    expect(bySlug.effect).toEqual({
      type: 'navigate',
      url: '/en/projects/odoo-fitness-erp/',
    });
  });

  it('converges gradient descent close to y = 2.4x + 1.1', () => {
    const sim = runGradientDescentSimulation(0.08, 80);
    expect(sim.finalWeight).toBeCloseTo(2.4, 1);
    expect(sim.finalBias).toBeCloseTo(1.1, 1);
    expect(sim.finalMse).toBeLessThan(0.005);
    expect(sim.lines.some((l) => l.includes('Converged hypothesis'))).toBe(true);
  });

  it('handles theme, language, copy, clear, and autocomplete', () => {
    expect(executeTerminalCommand('theme light', 'es', MOCK_PROJECTS).effect).toEqual({
      type: 'theme',
      value: 'light',
    });
    expect(executeTerminalCommand('lang en', 'es', MOCK_PROJECTS).effect).toEqual({
      type: 'lang',
      value: 'en',
    });
    expect(executeTerminalCommand('clear', 'en', MOCK_PROJECTS).effect).toEqual({
      type: 'clear',
    });
    expect(getAutocompleteMatch('demo')).toBe('demo gradient');
    expect(getAutocompleteMatch('who')).toBe('whoami');
    expect(getAutocompleteMatch('nonexistent')).toBeNull();
  });
});

describe('i18n URL helpers', () => {
  it('builds localized paths cleanly', () => {
    expect(getLocalizedPath('es', '/')).toBe('/');
    expect(getLocalizedPath('en', '/')).toBe('/en/');
    expect(getLocalizedPath('es', '/cv/')).toBe('/cv/');
    expect(getLocalizedPath('en', '/cv/')).toBe('/en/cv/');
    expect(getProjectUrl('es', 'odoo-fitness-erp')).toBe('/proyectos/odoo-fitness-erp/');
    expect(getProjectUrl('en', 'odoo-fitness-erp')).toBe('/en/projects/odoo-fitness-erp/');
  });
});
