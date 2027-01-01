import { type ContentMenu } from '@qwik.dev/router';
import { type MarkdownItems } from './types';

export type GuideMenuState = 'closed' | 'keyboard' | 'pointer';

const menuItemPriority: Record<string, number> = {
  'Getting Started': 1,
  Travel: 3,
  Protection: 4,
  Economy: 5,
  Progression: 6,
  Vehicles: 7,
  Building: 8,
  Social: 9,
  Gameplay: 10,
};

const label = (part: string) =>
  part
    .split(/[-_]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

export function buildMenu(
  markdownItems: MarkdownItems,
  basePath = '/help/'
): ContentMenu[] {
  type MenuNode = { text: string; href?: string; items?: MenuNode[] };
  const root: MenuNode[] = [];
  for (const [path, metadata] of Object.entries(markdownItems).sort(
    ([a], [b]) => a.localeCompare(b)
  )) {
    const parts = path.split('/').filter(Boolean).slice(1);
    if (!parts.length) {
      root.push({ text: metadata.title, href: basePath });
      continue;
    }
    let items = root;
    for (let i = 0; i < parts.length; i++) {
      const href = `${basePath}${parts.slice(0, i + 1).join('/')}/`;
      let item = items.find((entry) => entry.href === href);
      if (!item) {
        item = { text: markdownItems[href]?.title || label(parts[i]), href };
        items.push(item);
      }
      if (i < parts.length - 1) {
        item.items ||= [];
        items = item.items;
      }
    }
  }
  const sort = (items: MenuNode[]) => {
    items.sort(
      (a, b) =>
        (menuItemPriority[a.text || ''] ?? 100) -
          (menuItemPriority[b.text || ''] ?? 100) ||
        (a.text || '').localeCompare(b.text || '')
    );
    items.forEach((item) => item.items && sort(item.items));
  };
  sort(root);
  return root;
}

export function searchGuides(markdownItems: MarkdownItems, query: string) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = (value: string) => {
    const text = value.toLowerCase();
    return terms.every((term) => text.includes(term));
  };
  const relevance = (item: MarkdownItems[string]) => {
    if (matches(item.title)) return 2;
    if (item.description && matches(item.description)) return 1;
    return 0;
  };
  return Object.entries(markdownItems)
    .filter(([path, item]) => {
      return matches(
        `${item.title} ${item.description || ''} ${item.keywords || ''} ${path}`
      );
    })
    .sort(
      ([, a], [, b]) =>
        relevance(b) - relevance(a) || a.title.localeCompare(b.title)
    );
}

export function guideDestination(markdownItems: MarkdownItems, query: string) {
  const title = query.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!title) return;
  const results = searchGuides(markdownItems, title);
  if (results.length === 1) return results[0][0];
  const exact = results.filter(
    ([, item]) => item.title.toLowerCase() === title
  );
  if (exact.length === 1) return exact[0][0];
}
