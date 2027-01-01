/**
 * Selected work / portfolio entries.
 *
 * PLACEHOLDERS — replace every field with real project details before launch.
 * Do not present these sample cards as completed client work.
 *
 * To add a project, copy an object and set `placeholder: false`.
 */

export type PortfolioItem = {
  id: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  outcome: string;
  tags: string[];
  href: string;
  placeholder: boolean;
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'placeholder-1',
    title: '[Placeholder] Project title',
    client: '[Placeholder] Client or business type',
    category: 'Website',
    summary:
      '[Placeholder] One or two sentences about the problem, the product, and who it was for. Replace this with a real project summary.',
    outcome: '[Placeholder] A concrete, honest result — for example “launched a booking site the owner can update.”',
    tags: ['Placeholder', 'Web'],
    href: '',
    placeholder: true,
  },
  {
    id: 'placeholder-2',
    title: '[Placeholder] Project title',
    client: '[Placeholder] Client or business type',
    category: 'Web app',
    summary:
      '[Placeholder] Describe the workflow you improved or the tool you built. Keep it specific once the real project is ready.',
    outcome: '[Placeholder] What changed for the client after launch.',
    tags: ['Placeholder', 'App'],
    href: '',
    placeholder: true,
  },
  {
    id: 'placeholder-3',
    title: '[Placeholder] Project title',
    client: '[Placeholder] Client or business type',
    category: 'Internal tool',
    summary:
      '[Placeholder] Note the stack only if it helps the reader. Focus on the business need and what shipped.',
    outcome: '[Placeholder] Optional link or result. Leave href empty if there is no public URL.',
    tags: ['Placeholder', 'Tools'],
    href: '',
    placeholder: true,
  },
];
