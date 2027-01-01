import {
  component$,
  useSignal,
  $,
  useVisibleTask$,
  useOnDocument,
  useOnWindow,
  type Signal,
} from '@qwik.dev/core';
import {
  type ContentMenu,
  Link,
  useLocation,
  useNavigate,
} from '@qwik.dev/router';
import { markdownItems } from './guides';
import {
  buildMenu,
  guideDestination,
  searchGuides,
  type GuideMenuState,
} from '.';
import { MenuItems } from './Menuitems';
import Book from 'lucide-icons-qwik/icons/Book';
import Search from 'lucide-icons-qwik/icons/Search';

export const DocsSidebar = component$<{ menuState: Signal<GuideMenuState> }>(
  ({ menuState }) => {
    const { url } = useLocation();
    const menuItems = buildMenu(markdownItems);
    const query = useSignal('');
    const panel = useSignal<HTMLDivElement>();
    const field = useSignal<HTMLInputElement>();
    const navigate = useNavigate();
    const pathname = `${url.pathname.replace(/\/$/, '')}/`;
    const searching = query.value.trim().length > 0;
    const results = searching ? searchGuides(markdownItems, query.value) : [];

    const saveScrollPosition = $(() => {
      menuState.value = 'closed';
      try {
        const scrollTop =
          document.getElementById('docs-sidebar')?.scrollTop || 0;
        sessionStorage.setItem('docs-sidebar', String(scrollTop));
      } catch {
        // Saving scroll position is optional in private browsing.
      }
    });

    // Storage can be unavailable in private browsing. The menu must work without it.
    // oxlint-disable-next-line qwik/no-use-visible-task
    useVisibleTask$(() => {
      try {
        const position = Number(sessionStorage.getItem('docs-sidebar'));
        const sidebar = document.getElementById('docs-sidebar');
        if (sidebar && Number.isFinite(position)) sidebar.scrollTop = position;
      } catch {
        // Start at the top.
      }
    });

    // The menu precedes its toggle. Move keyboard focus after it becomes visible.
    // oxlint-disable-next-line qwik/no-use-visible-task
    useVisibleTask$(
      ({ track }) => {
        const openedBy = track(() => menuState.value);
        if (openedBy === 'closed') return;
        panel.value?.scrollTo({ top: 0, behavior: 'instant' });
        if (
          openedBy === 'keyboard' &&
          document.activeElement?.id === 'docs-menu-toggle'
        )
          field.value?.focus({ preventScroll: true });
      },
      { strategy: 'document-ready' }
    );

    useOnWindow(
      'resize',
      $(() => {
        if (window.innerWidth >= 1024) menuState.value = 'closed';
      })
    );
    useOnDocument(
      ['pointerdown', 'focusin'],
      $((event) => {
        if (
          menuState.value !== 'closed' &&
          event.target instanceof Element &&
          !event.target.closest('#docs-sidebar, #docs-menu-toggle')
        ) {
          menuState.value = 'closed';
        }
      })
    );
    useOnDocument(
      'keydown',
      $((event) => {
        if (event.key === 'Escape' && menuState.value !== 'closed') {
          menuState.value = 'closed';
          document.getElementById('docs-menu-toggle')?.focus();
        }
      })
    );

    return (
      <aside class="lg:lum-card lg:lum-grad-bg-lum-card-bg/80 lg:dark:lum-grad-bg-gray-900/50 fixed top-[var(--docs-menu-top)] left-4 z-40 max-w-[calc(100vw-2rem)] px-0 pt-0 pb-0 lg:inset-y-24 lg:top-24 lg:left-12 lg:w-1/6 lg:px-3 lg:backdrop-blur-lg xl:px-5">
        <div
          id="docs-sidebar"
          class="relative flex min-h-0 flex-col lg:h-full lg:gap-4 lg:overflow-y-auto"
        >
          <div class="border-lum-border/25 hidden items-center gap-2 border-b pb-3 lg:flex">
            <Book size={20} />
            <h5 class="min-w-0 flex-1 font-bold wrap-break-word">
              Documentation
            </h5>
          </div>
          <div
            ref={panel}
            class={{
              'docs-menu lum-card lum-grad-bg-lum-card-bg/80 dark:lum-grad-bg-gray-900/50 lg:lum-bg-transparent absolute top-full left-0 mt-0 flex max-h-[var(--docs-menu-height)] w-72 max-w-[calc(100vw-2rem)] gap-3 overflow-y-auto overscroll-contain p-4 backdrop-blur-lg motion-safe:transition-[opacity,translate] lg:static lg:mt-0 lg:max-h-none lg:w-full lg:max-w-full lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-none lg:p-0 lg:backdrop-blur-none': true,
              'pointer-events-none invisible -translate-y-2 opacity-0 lg:pointer-events-auto lg:visible lg:translate-y-0 lg:opacity-100':
                menuState.value === 'closed',
            }}
          >
            <div class="flex items-center gap-3">
              <Search size={24} />
              <input
                ref={field}
                id="docs-guide-search"
                type="search"
                aria-label="Search player guides"
                placeholder="Search guides..."
                enterKeyHint="search"
                onKeyDown$={async (event, input) => {
                  if (event.key !== 'Enter' || event.isComposing) return;
                  const href = guideDestination(markdownItems, input.value);
                  if (!href) return;
                  await saveScrollPosition();
                  await navigate(href);
                }}
                bind:value={query}
                aria-controls={searching ? 'docs-search-results' : undefined}
                class="lum-input lum-btn-p-1 w-full min-w-0"
              />
            </div>

            {searching ? (
              <div id="docs-search-results" class="flex flex-col gap-2">
                <p role="status" class="text-lum-text-secondary text-sm">
                  {results.length === 1
                    ? '1 guide found'
                    : results.length
                      ? `${results.length} guides found`
                      : 'No guides found. Try another search.'}
                </p>
                {results.map(([href, item]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick$={saveScrollPosition}
                    class="lum-btn lum-bg-transparent min-w-0 flex-col items-start text-left wrap-break-word whitespace-normal"
                    aria-current={href === pathname ? 'page' : undefined}
                  >
                    <span>{item.title}</span>
                    <span class="text-lum-text-secondary text-xs max-lg:[@media(max-height:26rem)]:sr-only">
                      {item.description}
                    </span>
                  </Link>
                ))}
              </div>
            ) : menuItems.length > 0 ? (
              <MenuItems
                key={pathname}
                items={menuItems}
                pathname={pathname}
                markdownItems={markdownItems}
                onClick$={saveScrollPosition}
              />
            ) : (
              <div class="py-4 text-center">
                <p>No documentation found</p>
                <p class="mt-2 text-sm">
                  Add markdown files to your docs directory
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>
    );
  }
);

export function createBreadcrumbs(
  menu: ContentMenu | undefined,
  pathname: string
) {
  if (!menu?.items) return [];

  function findPath(
    items: ContentMenu[],
    path: ContentMenu[] = []
  ): ContentMenu[] | null {
    for (const item of items) {
      if (item.href === pathname) {
        return [...path, item];
      }

      if (item.items?.length) {
        const result = findPath(item.items, [...path, item]);

        if (result) return result;
      }
    }

    return null;
  }

  const result = findPath(menu.items);
  return result || [];
}
