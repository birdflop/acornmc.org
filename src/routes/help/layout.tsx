import { component$, Slot, useSignal } from '@qwik.dev/core';
import { useContent, useLocation } from '@qwik.dev/router';
import { generateHead } from '~/root';
import type { GuideMenuState } from '~/components/docs';
import { markdownItems } from '~/components/docs/guides';
import { Breadcrumbs } from '~/components/docs/Breadcrumbs';
import { DocsSidebar } from '~/components/docs/SideBar';
import Contributors from '~/components/docs/Contributors';
import { OnThisPage } from '~/components/docs/ThisPage';
import './layout.css';

export default component$(() => {
  const menuState = useSignal<GuideMenuState>('closed');
  const { headings } = useContent();
  const { url } = useLocation();
  const currentPath = `${url.pathname.replace(/\/$/, '')}/`;
  const title = markdownItems[currentPath]?.title ?? 'Docs';
  const hasTitle = headings?.[0]?.level === 1 && headings[0].text === title;
  return (
    <div class="docs-handbook text-lum-text min-h-dvh pt-20 [--color-lum-accent:var(--color-blue-700)] lg:pl-[calc(100%/6+3rem)] xl:pr-[calc(100%/6+3rem)] dark:[--color-lum-accent:var(--color-blue-400)]">
      <DocsSidebar key={currentPath} menuState={menuState} />
      <Breadcrumbs menuState={menuState} />
      <main class="markdown mx-auto w-full max-w-4xl min-w-0 px-4 pt-24 pb-24 sm:px-6">
        <article class="docs-content min-w-0 wrap-break-word [&_h1]:scroll-mt-44! [&_h2]:scroll-mt-44! [&_h3]:scroll-mt-44! [&_pre]:max-w-full [&_pre]:overflow-x-auto">
          {!hasTitle && (
            <h1 class="border-b border-gray-700 pb-4 text-center font-bold">
              {title}
            </h1>
          )}
          <Slot />
          <Contributors />
        </article>
      </main>
      <OnThisPage key={currentPath} />
    </div>
  );
});

export const head = generateHead({});
