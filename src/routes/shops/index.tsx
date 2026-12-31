import { component$ } from '@qwik.dev/core';
import { Link } from '@qwik.dev/router';
import { generateHead } from '~/root';

// @ts-expect-error vite-imagetools
import Background from '~/components/images/shops.png?jsx&format=avif&w=1280;1920;2560;3840';

import Bulk from '~/components/images/shops/bulk.png?jsx';
import Combined from '~/components/images/shops/combined.png?jsx';
import Example from '~/components/images/shops/example.png?jsx';
import Free from '~/components/images/shops/free.png?jsx';
import Locations from '~/components/images/shops/locations.png?jsx';
import Sign from '~/components/images/shops/sign.png?jsx';

export default component$(() => {
  return (
    <>
      <Background
        id="bg"
        alt="Background"
        class={{
          'fixed top-0 -z-10 h-[50lvh] w-lvw scale-105 overflow-hidden object-cover blur-none brightness-85 saturate-85 sepia-15 dark:opacity-50': true,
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
          class="flex w-full max-w-5xl flex-col items-center justify-center px-20 pt-18 text-gray-100 xl:max-w-6xl 2xl:max-w-7xl"
        >
          <div class="relative flex flex-col gap-4 xl:gap-8">
            <div class="absolute -inset-4 rounded-4xl blur-lg backdrop-blur-md" />
            <h1
              class={{
                'text-center text-6xl font-extrabold drop-shadow-lg xl:text-7xl': true,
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
                Shops
              </span>
            </h1>
          </div>
        </div>
      </section>
      <div class="bg-bg border-lum-border/10 border-t">
        <main class="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-12 sm:px-10 lg:grid-cols-3 lg:gap-12 lg:pt-20">
          <div class="flex min-w-0 flex-col gap-6 lg:col-span-2">
            <h2 class="text-3xl font-extrabold sm:text-5xl">
              How to create a{' '}
              <span class="bg-linear-to-br from-blue-700 to-cyan-800 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-200">
                ChestShop
              </span>
            </h2>
            <ol class="text-lum-text-secondary ml-5 list-decimal space-y-2">
              <li>Choose a location for your shop in any survival world.</li>
              <li>Fill an empty chest with the item you want to sell.</li>
              <li>
                Hold Shift and right-click to place a sign on the chest, or
                place the sign above it.
              </li>
              <li>
                Leave the first line blank. On the second line, enter the number
                of items per trade.
              </li>
              <li>
                On the third line, use <code>B</code> to let players buy from
                you or <code>S</code> to let players sell to you. Add the price
                without a currency symbol. For example, <code>B 100</code> lets
                players buy the quantity on line two for $100.
              </li>
              <li>
                Enter <code>?</code> on the fourth line. Close the sign editor
                to fill in your name and the item from the chest.
              </li>
            </ol>
            <p class="text-lum-text-secondary">
              To help players find your shop, you can set a warp with{' '}
              <code>/iwarp create [name] [days]</code>. Check the{' '}
              <Link
                href="/help/economy/#warps"
                class="text-blue-700 underline dark:text-blue-300"
              >
                warp costs and renewal details
              </Link>{' '}
              before you create one.
            </p>
          </div>
          <div class="grid grid-cols-1 content-start items-center gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <Sign
              class="rounded-lum mx-auto w-full max-w-sm"
              alt="Blank first line, then 1, B 100 and a question mark on separate lines"
            />
            <Example
              class="rounded-lum mx-auto w-full max-w-sm"
              alt="Completed shop selling one netherite ingot for $100"
            />
          </div>
          <div class="min-w-0 lg:col-span-3">
            <h2 class="mb-6 text-3xl font-extrabold sm:text-5xl">
              Advanced ChestShops
            </h2>
            <div
              class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
              style={{
                '--lum-border-radius': '1.5rem',
              }}
            >
              <div class="lum-card lum-grad-bg-lum-card-bg/50 p-4">
                <Locations
                  class="rounded-lum-4 w-full"
                  alt="Shop sign on a post directly above a chest"
                />
                <h3 class="mt-2 text-lg font-bold">Sign Locations</h3>
                <p class="text-lum-text-secondary">
                  Place your sign on the chest or directly above it.
                </p>
              </div>
              <div class="lum-card lum-grad-bg-lum-card-bg/50 p-4">
                <Free
                  class="rounded-lum-4 w-full"
                  alt="Sign offering one free netherite ingot"
                />
                <h3 class="mt-2 text-lg font-bold">Free Shops</h3>
                <p class="text-lum-text-secondary">
                  Use <code>B FREE</code> on line three to give away items or{' '}
                  <code>S FREE</code> to accept donations.
                </p>
              </div>
              <div class="lum-card lum-grad-bg-lum-card-bg/50 p-4">
                <Bulk
                  class="rounded-lum-4 w-full"
                  alt="Bulk shop with 128 on line two and B 1000 on line three"
                />
                <h3 class="mt-2 text-lg font-bold">Bulk Sales</h3>
                <p class="text-lum-text-secondary">
                  To sell multiple stacks at once, enter the total quantity on
                  line two. This shop sells 128 ingots for $1000 per trade.
                </p>
              </div>
              <div class="lum-card lum-grad-bg-lum-card-bg/50 p-4">
                <Combined
                  class="rounded-lum-4 w-full"
                  alt="One netherite ingot with separate buy and sell prices"
                />
                <h3 class="mt-2 text-lg font-bold">Combined Shops</h3>
                <p class="text-lum-text-secondary">
                  Use <code>B 100 : 80 S</code> on line three to let players buy
                  for $100 or sell to you for $80.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
});

export const head = generateHead({
  title: 'Shops | AcornMC',
  description:
    'Learn where to place a ChestShop sign and how to set prices, sell in bulk and combine buying and selling.',
});
