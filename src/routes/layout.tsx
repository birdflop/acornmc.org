import { component$, Slot, useVisibleTask$ } from '@qwik.dev/core';
import { useLocation } from '@qwik.dev/router';

import Footer from '~/components/Footer';
import Nav from '~/components/Nav';
import { trackPageMotion } from '~/components/page-motion';

export default component$(() => {
  const location = useLocation();
  // oxlint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(
    ({ track }) => {
      track(() => location.url.pathname);
      return trackPageMotion();
    },
    { strategy: 'document-ready' }
  );

  return (
    <>
      <Nav />

      <Slot />
      <Footer />
    </>
  );
});
