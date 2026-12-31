import {
  component$,
  useSignal,
  useStore,
  useTask$,
  useVisibleTask$,
} from '@qwik.dev/core';
import { generateHead } from '~/root';

import Loader2 from 'lucide-icons-qwik/icons/Loader2';
import SiDiscord from 'simple-icons-qwik/icons/SiDiscord';
import { Acorn } from '~/components/Acorn';
import { discordLink } from '~/components/Nav';
import Testimonials from '~/components/home/Testimonials';
import Why from '~/components/home/Why';

// @ts-expect-error vite-imagetools
import Background from '~/components/images/bg.png?jsx&format=avif&w=1280;1920;2560;3840';

import {
  copyServerAddress,
  loadCommunityStatus,
  serverAddress,
  type CommunityStatus,
} from '~/components/home/community';

export default component$(() => {
  const status = useStore<CommunityStatus>({ server: null, discord: null });
  const address = useSignal<HTMLElement>();
  const feedback = useSignal('');
  const copying = useSignal(false);

  // oxlint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(({ cleanup }) => {
    cleanup(loadCommunityStatus(status));
  });

  useTask$(({ track, cleanup }) => {
    if (!track(() => feedback.value)) return;
    const timer = setTimeout(() => {
      feedback.value = '';
    }, 4000);
    cleanup(() => clearTimeout(timer));
  });

  return (
    <>
      <Background
        id="bg"
        alt=""
        class={{
          'fixed bottom-0 -z-10 h-lvh w-lvw scale-105 overflow-hidden object-cover blur-none brightness-85 saturate-85 sepia-15 dark:opacity-50': true,
        }}
      />
      <section
        class="relative flex min-h-svh justify-center overflow-hidden"
        style={{
          '--lum-border-radius': '1.5rem',
        }}
      >
        <div
          id="hero"
          class="flex w-full max-w-5xl flex-col items-center justify-center px-4 pt-20 pb-20 text-gray-100 sm:px-10 sm:pb-6 lg:px-20 lg:pb-0 xl:max-w-6xl 2xl:max-w-7xl"
        >
          <div class="relative flex flex-col gap-4 xl:gap-8">
            <div class="absolute -inset-4 rounded-4xl bg-gray-950/40 blur-lg backdrop-blur-md dark:bg-transparent" />
            <h1
              class={{
                'text-center text-5xl font-extrabold drop-shadow-lg sm:text-6xl xl:text-7xl [@media(max-height:26rem)]:text-3xl!': true,
                'animate-in fade-in motion-safe:slide-in-from-top-16 motion-safe:duration-600': true,
              }}
            >
              <span
                class="text-transparent"
                style={{
                  background: 'linear-gradient(135deg, #3b74ff, #7AFFEA)',
                  backgroundClip: 'text',
                }}
              >
                Minecraft
              </span>{' '}
              as it should be.
            </h1>
          </div>
          <div class="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-12">
            <button
              type="button"
              title="Copy server address"
              aria-label={`Copy server address ${serverAddress}`}
              aria-busy={copying.value}
              onClick$={async () => {
                if (copying.value) return;
                copying.value = true;
                feedback.value = '';
                try {
                  feedback.value = await copyServerAddress(address.value);
                } finally {
                  copying.value = false;
                }
              }}
              class="lum-btn lum-btn-p-4 lum-bg-blue-950/75 hover:lum-bg-blue-900 active:lum-bg-blue-900 animate-in fade-in motion-safe:slide-in-from-top-16 text-lg backdrop-blur-sm motion-safe:duration-800"
            >
              <Acorn size={36} />
              <span class="flex flex-col gap-1 text-left">
                <span class="flex items-center gap-2 font-bold">
                  <span ref={address} class="select-all">
                    {serverAddress}
                  </span>
                </span>
                <span class="flex items-center gap-1 text-sm">
                  {!feedback.value &&
                    !copying.value &&
                    status.server === null && (
                      <Loader2
                        size={16}
                        aria-hidden="true"
                        class="motion-safe:animate-spin"
                      />
                    )}
                  {feedback.value ||
                    (copying.value
                      ? 'Copying…'
                      : (status.server ?? 'Click to copy IP'))}
                </span>
              </span>
            </button>
            <span class="sr-only" role="status" aria-live="polite">
              {feedback.value || status.server}
            </span>
            <a
              href={discordLink}
              target="_blank"
              class="lum-btn lum-btn-p-4 lum-bg-indigo-950/75 hover:lum-bg-indigo-900 active:lum-bg-indigo-900 animate-in fade-in motion-safe:slide-in-from-top-16 fill-current text-lg backdrop-blur-sm motion-safe:duration-800"
            >
              <SiDiscord size={36} />
              <span class="flex flex-col gap-1 text-left">
                <span class="flex items-center gap-2 font-bold">Discord</span>
                <span class="flex items-center gap-1 text-sm">
                  {status.discord === null && (
                    <Loader2
                      size={16}
                      aria-hidden="true"
                      class="motion-safe:animate-spin"
                    />
                  )}
                  {status.discord ?? 'Checking status…'}
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>
      <div class="bg-bg border-lum-border/10 border-t">
        <Why />
        <Testimonials />
      </div>
    </>
  );
});

export const head = generateHead({});
