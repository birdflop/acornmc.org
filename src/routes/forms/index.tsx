import { component$ } from '@qwik.dev/core';
import { Link } from '@qwik.dev/router';
import { applicationForms } from '~/components/forms';

// @ts-expect-error vite-imagetools
import Background from '~/components/images/forms.png?jsx&format=avif&w=1280;1920;2560;3840';
import { generateHead } from '~/root';

export default component$(() => {
  return (
    <>
      <Background
        id="bg"
        alt=""
        class={{
          'fixed top-0 -z-10 h-[50lvh] min-h-72 w-lvw scale-105 overflow-hidden object-cover blur-none brightness-85 saturate-85 sepia-15 dark:opacity-50': true,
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
          class="flex w-full max-w-5xl flex-col items-center justify-center px-4 pt-18 pb-6 text-gray-100 md:px-20 md:pb-0 xl:max-w-6xl 2xl:max-w-7xl"
        >
          <div class="relative flex flex-col gap-4 xl:gap-8">
            <div class="absolute -inset-4 rounded-4xl bg-gray-950/40 blur-lg backdrop-blur-md dark:bg-transparent" />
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
                Forms
              </span>{' '}
            </h1>
          </div>
          <nav
            aria-label="Find a form"
            class="mt-8 flex flex-wrap justify-center gap-2 md:hidden"
          >
            <a
              href="#ban-appeal"
              class="lum-btn lum-bg-gray-950/75 hover:lum-bg-gray-800 active:lum-bg-gray-800 backdrop-blur-sm"
            >
              Ban appeals
            </a>
            <a
              href="#trainee"
              class="lum-btn lum-bg-gray-950/75 hover:lum-bg-gray-800 active:lum-bg-gray-800 backdrop-blur-sm"
            >
              Trainee application
            </a>
          </nav>
        </div>
      </section>
      <div class="bg-bg border-lum-border/10 border-t">
        <main class="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-12 sm:px-10 md:grid-cols-2 md:pt-20">
          <section
            class="flex min-w-0 flex-col items-start gap-5"
            aria-labelledby="ban-appeal"
          >
            <h2
              id="ban-appeal"
              tabIndex={-1}
              class="scroll-mt-20 text-4xl font-extrabold lg:text-5xl"
            >
              Ban{' '}
              <span class="bg-linear-to-br from-blue-700 to-cyan-800 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-200">
                Appeals
              </span>
            </h2>
            <a
              href={applicationForms.appeal}
              class="lum-btn lum-grad-bg-blue-500/20 max-w-full whitespace-normal"
            >
              Open ban appeal form
            </a>
            <p class="text-lum-text-secondary">
              Allow 1–2 days for staff to review your appeal. Please don’t send
              reminders while you wait. If your appeal is denied, wait 7 days
              before submitting another one.
            </p>
            <h3 class="text-2xl font-extrabold lg:text-3xl">
              Why does Acorn ask for an appeal?
            </h3>
            <p class="text-lum-text-secondary">
              Your appeal tells us why you want to return and shows that you
              understand what went wrong. In some cases, staff also need time to
              prepare for your return.
            </p>
          </section>
          <section
            class="flex min-w-0 flex-col items-start gap-5"
            aria-labelledby="trainee"
          >
            <h2
              id="trainee"
              tabIndex={-1}
              class="scroll-mt-20 text-4xl font-extrabold lg:text-5xl"
            >
              <span class="bg-linear-to-br from-blue-700 to-cyan-800 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-200">
                Trainee
              </span>
            </h2>
            <a
              href={applicationForms.trainee}
              class="lum-btn lum-grad-bg-blue-500/20 max-w-full whitespace-normal"
            >
              Open trainee application
            </a>
            <p class="text-lum-text-secondary">
              You must reach{' '}
              <Link
                href="/ranks/#stray"
                class="text-blue-700 underline dark:text-blue-300"
              >
                Stray rank
              </Link>{' '}
              or higher before applying for staff.
            </p>
            <p class="text-lum-text-secondary">
              We keep applications on file and choose candidates when we need
              staff. It can take up to two months to be accepted. If we select
              you, you’ll be promoted automatically when you log in. We don’t
              send rejection notices.
            </p>
            <p class="text-lum-text-secondary">
              Please don’t remind staff to check your application. To make
              changes, submit the form again. Reapplying each month can increase
              your chances, even if your answers stay the same.
            </p>
          </section>
        </main>
      </div>
    </>
  );
});

export const head = generateHead({
  title: 'Ban appeals and staff applications | AcornMC',
  description:
    'Find the AcornMC ban appeal form, the trainee application and guidance on what to include.',
});
