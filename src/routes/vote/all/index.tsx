import { component$, useSignal, useVisibleTask$ } from '@qwik.dev/core';
import { VoteLinks } from '~/components/vote/VoteLinks';
import { openVoteSites } from '~/components/vote/sites';
import { generateHead } from '~/root';

export default component$(() => {
  const status = useSignal('Use the links below to vote one site at a time.');

  // oxlint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(() => {
    status.value = openVoteSites();
  });

  return (
    <section class="mx-auto flex min-h-svh max-w-2xl flex-col items-center justify-center gap-4 px-4 py-20 text-center">
      <h1 class="text-4xl font-extrabold sm:text-5xl">AcornMC Vote</h1>
      <VoteLinks status={status.value} />
    </section>
  );
});

export const head = generateHead({
  title: 'AcornMC Vote',
  description: 'Vote for AcornMC!',
});
