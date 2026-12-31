import type { JSXOutput } from '@qwik.dev/core';
import { renderToString } from '@qwik.dev/core/server';
import { QwikRouterMockProvider } from '@qwik.dev/router';
import { expect, it } from 'vite-plus/test';
import Forms from '~/routes/forms';
import Ranks from '~/routes/ranks';
import Shops from '~/routes/shops';
import { getDocsFeed } from './docs/feed';

async function renderPage(page: JSXOutput) {
  const { html } = await renderToString(
    <QwikRouterMockProvider>
      <body>{page}</body>
    </QwikRouterMockProvider>
  );
  return html;
}

it('links players to the right application instructions and rank requirement', async () => {
  const forms = await renderPage(<Forms />);
  const ranks = await renderPage(<Ranks />);
  const handbook = getDocsFeed().pages.find((page) => page.path === '/help/');
  for (const anchor of ['ban-appeal', 'trainee']) {
    expect(handbook?.markdown).toContain(`(/forms/#${anchor})`);
    expect(forms).toContain(`id="${anchor}"`);
  }
  expect(forms).toMatch(
    /href="https:\/\/goo\.gl\/forms\/[^"]+"[^>]*>\s*Open ban appeal form/
  );
  expect(forms).toMatch(
    /href="https:\/\/forms\.gle\/[^"]+"[^>]*>\s*Open trainee application/
  );
  expect(forms).toContain('href="/ranks/#stray"');
  expect(ranks).toContain('id="stray"');
});

it('connects the ChestShop tutorial with the handbook’s warp instructions', async () => {
  const shops = await renderPage(<Shops />);
  const economy = getDocsFeed().pages.find(
    (page) => page.path === '/help/economy/'
  );
  expect(economy?.markdown).toContain('(/shops/)');
  expect(economy?.markdown).toMatch(/^## Warps$/m);
  expect(shops).toContain('href="/help/economy/#warps"');
  expect(shops).not.toContain('$100 per day');
});

it('provides the shop sign examples as text, including the two prices', async () => {
  const shops = await renderPage(<Shops />);
  const images = shops
    .match(/<img\b[^>]*>/g)
    ?.filter((tag) => !tag.includes('id="bg"'));
  expect(images).toHaveLength(6);
  for (const image of images ?? []) expect(image).toMatch(/\balt="[^"]+"/);
  expect(shops).toMatch(/<code\b[^>]*>B 100 : 80 S<\/code>/);
});
