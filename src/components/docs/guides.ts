import { docsVisibleTo } from './docs-audience';
import type { GuideMetadata, MarkdownItems } from './types';

// GitHub Pages serves static files. Resolve the website index from the same
// Markdown frontmatter at build time, without requiring a route loader.
const guides = import.meta.glob<GuideMetadata>(
  '/src/routes/help/**/index.{md,mdx}',
  {
    eager: true,
    import: 'frontmatter',
  }
);

export const markdownItems: MarkdownItems = {};
for (const [file, metadata] of Object.entries(guides)) {
  if (file.includes('/extras/') || !docsVisibleTo(metadata.audience, 'website'))
    continue;
  const path = file.replace('/src/routes', '').replace(/index\.mdx?$/, '');
  markdownItems[path] = metadata;
}
