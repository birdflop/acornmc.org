import { component$ } from '@qwik.dev/core';

// @ts-expect-error vite-imagetools
import Background from '~/components/images/vote.png?jsx&format=avif&w=1280;1920;2560;3840';

import { generateHead } from '~/root';

const downloadClass =
  'lum-btn xl:lum-btn-p-4 lum-bg-gray-950/75 hover:lum-bg-gray-800 active:lum-bg-gray-800 animate-in fade-in motion-safe:slide-in-from-top-16 text-lg backdrop-blur-sm motion-safe:duration-800';

export default component$(() => {
  return (
    <>
      <Background
        id="bg"
        alt=""
        class={{
          'fixed top-0 -z-10 h-[50lvh] min-h-96 w-lvw scale-105 overflow-hidden object-cover blur-none brightness-85 saturate-85 sepia-15 dark:opacity-50': true,
        }}
      />
      <section
        class="relative flex min-h-[50svh] justify-center overflow-hidden"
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
                'text-center text-4xl font-extrabold drop-shadow-lg sm:text-6xl xl:text-7xl': true,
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
                World
              </span>{' '}
              Downloads
            </h1>
          </div>
          <nav
            aria-label="Download a world by Minecraft version"
            class="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-12"
          >
            <a
              href="https://drive.proton.me/urls/MF2JJVTCD4#ip4Ns2ZtO2C-"
              class={downloadClass}
            >
              1.12
            </a>
            <a
              href="https://drive.proton.me/urls/XJHA3CQQVR#2rI1haoVg55_"
              class={downloadClass}
            >
              1.15
            </a>
            <a
              href="https://cdn.birdflop.com/files/bUmCyAko6uB5tm71/acorn-1-17-world-download.tar.gz"
              target="_blank"
              class={downloadClass}
            >
              1.17
            </a>
            <a
              href="https://cdn.birdflop.com/files/GIo0bc5FrFhJzOfx/acorn-1-18.tar.gz"
              target="_blank"
              class={downloadClass}
            >
              1.18
            </a>
            <a
              href="https://cdn.birdflop.com/files/5SnCu4cMJ8pkp92v/acorn-19.tar.gz"
              target="_blank"
              class={downloadClass}
            >
              1.19
            </a>
            <a
              href="https://mega.nz/file/IpoQUaYa#zM0J4Xc2wBwB8rsShKqbsmoEbjzabGQ2pZadkiCFy8o"
              target="_blank"
              class={downloadClass}
            >
              1.20
            </a>
            <a
              href="https://mega.nz/file/k44HXapB#b4CxMvMs6mxWujdYjkPj6hm-6Q8nOm1_PKWyKQipwVo"
              target="_blank"
              class={downloadClass}
            >
              1.21
            </a>
          </nav>
        </div>
      </section>
    </>
  );
});

export const head = generateHead({
  title: 'World downloads | AcornMC',
  description: 'Find download links for previous AcornMC worlds.',
});
