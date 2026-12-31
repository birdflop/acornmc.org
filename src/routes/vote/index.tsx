import { component$, useSignal } from '@qwik.dev/core';

import Background from '~/components/images/vote.png?format=avif&w=1280;1920;2560;3840&jsx';
import Gauge from 'lucide-icons-qwik/icons/Gauge';
import Road from 'lucide-icons-qwik/icons/Road';
import { VoteLinks } from '~/components/vote/VoteLinks';
import { openVoteSites } from '~/components/vote/sites';
import { generateHead } from '~/root';

export default component$(() => {
  const status = useSignal(
    'Allow pop-ups to open all four tabs, or choose a site below.'
  );

  return (
    <>
      <Background
        id="bg"
        alt=""
        class={{
          'fixed top-0 -z-10 h-[50lvh] w-lvw scale-105 overflow-hidden object-cover blur-none brightness-85 saturate-85 sepia-15 dark:opacity-50': true,
        }}
      />
      <section
        class="relative flex min-h-[35svh] justify-center overflow-hidden"
        style={{
          '--lum-border-radius': '1.5rem',
        }}
      >
        <div
          id="hero"
          class="flex w-full max-w-5xl flex-col items-center justify-center px-4 pt-20 pb-8 text-gray-100 xl:max-w-6xl 2xl:max-w-7xl"
        >
          <div class="relative flex flex-col gap-4 xl:gap-8">
            <div class="absolute -inset-4 rounded-4xl blur-lg backdrop-blur-md" />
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
                Vote
              </span>{' '}
              for Acorn!
            </h1>
          </div>
        </div>
      </section>
      <div class="bg-bg border-lum-border/10 border-t">
        <section class="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 pt-8 text-center">
          <h2 class="flex items-center gap-2 text-2xl font-extrabold">
            <Gauge size={32} />
            Fast-vote
          </h2>
          <button
            type="button"
            onClick$={() => {
              status.value = openVoteSites();
            }}
            class="lum-btn lum-grad-bg-lum-input-bg scroll-my-20 text-lg [@media(scripting:none)]:hidden"
          >
            <Road size={24} />
            Open vote sites
          </button>
          <VoteLinks status={status.value} />
        </section>
        <section class="mx-auto grid max-w-7xl gap-12 px-5 py-12 sm:p-10 md:grid-cols-2 lg:pt-20">
          <div class="flex flex-col gap-6">
            <h2 class="text-4xl font-extrabold lg:text-5xl">
              Why{' '}
              <span class="bg-linear-to-br from-blue-700 to-cyan-800 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-200">
                vote?
              </span>
            </h2>
            <p class="text-lum-text-secondary">
              When you vote for Acorn, you are helping the community grow by
              pushing Acorn higher on the top server lists. When this happens,
              more players join Acorn. Some of those players could become a
              great part of our community. Some of those players may even donate
              to the server, helping pay the costs to run Acorn.
            </p>
            <p class="text-lum-text-secondary">
              As a thank you for voting, we give players a crate key. You can
              use the crate key at warp crates to get money, claim blocks, and
              even rare items. We also give players a vote point which can be
              used in the vote shop to buy cool perks. Voting is also an
              important factor in ranking up. Our ranks are based on the number
              of votes you have. More votes leads to a higher rank which has
              more perks of its own. We also give a bonus crate key for voting 4
              times in one day. Vote using the buttons at the top of the page.
            </p>
          </div>
          <div class="flex flex-col gap-6">
            <h2 class="text-4xl font-extrabold lg:text-5xl">
              Voting problems?
            </h2>
            <p class="text-lum-text-secondary">
              Sometimes voting sites may tell you that you have already voted
              today. This could be caused by either of the following:
            </p>
            <ul class="text-lum-text-secondary ml-4 list-disc">
              <li>
                Someone has voted on that voting site today using your IP. This
                often happens when siblings who share the same wifi vote at the
                same time. Voting sites only allow for 1 vote per day from each
                IP address. If this is the case, you may want to consider voting
                with your mobile data rather than with wifi.
              </li>
              <li>
                You voted for another server on the voting site today. Voting
                sites only allow for 1 vote per day from each player. If this is
                the case, you may need to consider which server you want to use
                your vote on. Note that this problem only seems to occur on
                MCSO.
              </li>
            </ul>
            <p class="text-lum-text-secondary">
              Sometimes voting sites may tell you that the vote was registered,
              but the vote was never counted on Acorn. If this seems to be the
              case, take the following actions:
            </p>
            <ul class="text-lum-text-secondary ml-4 list-disc">
              <li>
                Check to make sure that the vote didn't reach Acorn. /votelast
                will tell you how long ago your last vote was. If you believe
                it's not representing your most recent vote, continue to the
                next bullet point
              </li>
              <li>
                Check to make sure that you didn't vote when the server was
                down. Acorn cannot register votes while the server is offline or
                restarting. You can check how long the server has been online in
                the channel description of the #global channel in the Discord.
              </li>
              <li>
                Check to make sure that we have not posted any announcements
                about this recently. If voting is going to be offline for a
                certain period of time, we will post an announcement about it.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
});

export const head = generateHead({
  title: 'Vote for Acorn | AcornMC',
  description:
    'Vote for AcornMC, learn about rewards and troubleshoot missing votes.',
});
