import { component$ } from '@qwik.dev/core';
import { voteSites } from './sites';
import MCSL from '~/components/images/vote/mcsl.png?format=avif&jsx';
import MCSO from '~/components/images/vote/mcso.png?format=avif&jsx';
import MCMP from '~/components/images/vote/mcmp.png?format=avif&jsx';
import TMCS from '~/components/images/vote/tmcs.png?format=avif&jsx';

const logos = { MCSL, MCSO, MCMP, TMCS };

export const VoteLinks = component$<{ status: string }>(({ status }) => (
  <>
    <p role="status" class="text-lum-text-secondary">
      {status}
    </p>
    <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {voteSites.map(({ name, href }) => {
        const Logo = logos[name];
        return (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener"
            class="lum-btn lum-grad-bg-lum-input-bg scroll-my-20 justify-center text-lg"
          >
            <Logo alt="" class="h-6 w-auto" />
            {name}
            <span class="sr-only"> (opens in a new tab)</span>
          </a>
        );
      })}
    </div>
  </>
));
