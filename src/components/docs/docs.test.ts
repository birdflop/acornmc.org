import { describe, expect, it } from 'vite-plus/test';
import {
  getDocsFeed,
  getDocsMetadata,
  parseDocsSources,
  buildDocsFeed,
} from './feed';
import { buildMenu, guideDestination, searchGuides } from './index';
import { filterDocsAudience } from './docs-audience';
import { markdownItems } from './guides';

describe('static handbook compatibility', () => {
  it('builds the versioned feed directly from the Markdown guides', () => {
    const feed = getDocsFeed();
    const metadata = getDocsMetadata();
    expect(markdownItems).toEqual(metadata);
    expect(feed.version).toBe(1);
    expect(feed.pages.map((page) => page.path).sort()).toEqual(
      Object.keys(metadata).sort()
    );
    expect(feed.root).toBe('https://acornmc.org/help/');
    expect(feed.menu).toEqual(buildMenu(metadata));
    for (const page of feed.pages) {
      expect(page.path).toMatch(/^\/help\/(?:[a-z0-9_-]+\/)*$/);
      expect(page.title.trim()).not.toBe('');
      expect(page.markdown.length).toBeLessThanOrEqual(500000);
      expect(page.markdown.trim().length).toBeGreaterThan(0);
      expect(page.markdown).not.toMatch(/^---\r?\n/);
    }
  });

  it('links from handbook pages to existing routes on the static site', () => {
    const files = import.meta.glob('/src/routes/**/index.{md,mdx,tsx}');
    const routes = new Set(
      Object.keys(files).map((file) =>
        file.replace('/src/routes', '').replace(/index\.[^.]+$/, '')
      )
    );
    const missing: string[] = [];
    for (const page of getDocsFeed().pages) {
      for (const [, href] of page.markdown.matchAll(
        /(?<!!)\[[^\]\n]*\]\((\/(?!\/)[^)\s]*)\)/g
      )) {
        const path = href.split(/[?#]/)[0].replace(/\/?$/, '/');
        if (!routes.has(path)) missing.push(`${page.path} → ${href}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('preserves website paths, extra buttons, and Markdown links', () => {
    const source = '[Grief](/help/preventing_grief/#claims)';
    const feed = buildDocsFeed({
      '/src/routes/help/index.md': `---
title: Handbook
extra_buttons:
  - label: Grief
    href: /help/preventing_grief/
---
${source}`,
      '/src/routes/help/preventing_grief/index.md':
        '---\ntitle: Preventing Grief\n---\nProtect your build.',
    });
    expect(feed.pages[0].path).toBe('/help/');
    expect(feed.pages[0].markdown).toBe(source);
    expect(feed.pages[0].extra_buttons).toEqual([
      { label: 'Grief', href: '/help/preventing_grief/' },
    ]);
    expect(
      feed.menu.find((item) => item.text === 'Preventing Grief')?.href
    ).toBe('/help/preventing_grief/');
  });

  it('derives audience-specific metadata without including Markdown in UI data', () => {
    const sources = {
      '/src/routes/help/shared/index.md':
        '---\ntitle: Shared\n---\nShared content',
      '/src/routes/help/game/index.md':
        '---\ntitle: In game\naudience: minecraft\n---\nGame content',
    };
    expect(parseDocsSources(sources, 'website').metadata).toEqual({
      '/help/shared/': { title: 'Shared' },
    });
    expect(buildDocsFeed(sources).pages).toHaveLength(2);
  });

  it('uses metadata titles for nested guides and searches all query terms', () => {
    const metadata = {
      '/help/': { title: 'Getting Started' },
      '/help/claims/locking/': {
        title: 'Lock containers',
        description: 'Protect your chests',
      },
    };
    expect(
      buildMenu(metadata).find((item) => item.href === '/help/claims/')
        ?.items?.[0].text
    ).toBe('Lock containers');
    expect(
      searchGuides(metadata, ' CHESTS lock ').map(([href]) => href)
    ).toEqual(['/help/claims/locking/']);
    expect(searchGuides(metadata, 'missing')).toEqual([]);
  });

  it.each([
    ['claims /trust', 'preventing_grief'],
    ['golden shovel', 'preventing_grief'],
    ['chest lock', 'preventing_grief'],
    [' /SETHOME ', 'ranks'],
    ['render distance', 'faq'],
    ['/votenext', 'faq'],
    ['voice proximity', 'proximity_chat'],
    ['jobs', 'economy'],
    ['chest shop', 'economy'],
    ['bug reports', 'suggestions'],
    ['plugins', 'community'],
    ['/ticket', 'support'],
    ['donation', 'terms_and_conditions'],
    ['/cdonation', 'preventing_grief'],
    ['chat spam', 'rules'],
  ])('finds a player guide for %s', (query, slug) => {
    const [result] = searchGuides(markdownItems, query);
    expect(result?.[0]).toBe(`/help/${slug}/`);
    expect(result?.[1].description?.trim()).toBeTruthy();
  });

  it('prefers matching titles to incidental keyword mentions', () => {
    const metadata = {
      '/help/community/': { title: 'Community', keywords: 'chat support' },
      '/help/support/': { title: 'Support' },
    };
    expect(searchGuides(metadata, 'support').map(([href]) => href)).toEqual([
      '/help/support/',
      '/help/community/',
    ]);
  });

  it('opens a unique search or exact guide title on Enter without guessing', () => {
    const guides = {
      '/help/support/': { title: 'Support', keywords: 'chat /ticket' },
      '/help/voice/': { title: 'Voice Chat', keywords: 'support' },
    };
    expect(guideDestination(guides, ' /ticket ')).toBe('/help/support/');
    expect(guideDestination(guides, ' SUPPORT ')).toBe('/help/support/');
    expect(guideDestination(guides, 'chat')).toBeUndefined();
    expect(guideDestination(guides, 'unknown')).toBeUndefined();
    expect(guideDestination(guides, '   ')).toBeUndefined();
    expect(
      guideDestination({ '/help/': { title: 'Home' } }, '')
    ).toBeUndefined();
  });

  it('keeps duplicate titles open for the player to choose', () => {
    const guides = {
      '/help/voice/': { title: 'Voice Chat' },
      '/help/other/': { title: 'Voice Chat settings' },
    };
    expect(guideDestination(guides, 'voice   CHAT')).toBe('/help/voice/');
    expect(
      guideDestination(
        {
          ...guides,
          '/help/game/voice/': { title: 'Voice Chat' },
        },
        'voice chat'
      )
    ).toBeUndefined();
  });

  it('filters website sections while preserving fenced marker examples', () => {
    const source =
      'Shared\n{/* audience:website */}\nWebsite\n{/* /audience */}\n{/* audience:minecraft */}\nMinecraft\n{/* /audience */}\n```md\n{/* audience:website */}\n```\n';
    expect(filterDocsAudience(source, 'minecraft')).toBe(
      'Shared\nMinecraft\n```md\n{/* audience:website */}\n```\n'
    );
    expect(() =>
      filterDocsAudience('{/* /audience */}', 'minecraft')
    ).toThrow();
  });
});
