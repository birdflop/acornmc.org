export function trackPageMotion() {
  const background = document.getElementById('bg');
  const hero = document.getElementById('hero');
  // Moving controls down inside an overflow-hidden section clips their hit targets.
  const title = hero?.querySelector('a, button') ? null : hero;
  if (!background && !title) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame: number | undefined;

  function paint(y: number) {
    if (background) {
      background.style.transform = y ? `translateY(-${y / 3}px)` : '';
      background.style.setProperty('--tw-blur', y ? `blur(${y / 20}px)` : '');
    }
    if (title) title.style.transform = y ? `translateY(${y / 2}px)` : '';
  }

  function update() {
    frame = undefined;
    paint(reduced.matches ? 0 : Math.max(0, window.scrollY));
  }

  function schedule() {
    if (!reduced.matches && frame === undefined) {
      frame = requestAnimationFrame(update);
    }
  }

  function refresh() {
    if (frame !== undefined) cancelAnimationFrame(frame);
    update();
  }

  window.addEventListener('scroll', schedule, { passive: true });
  reduced.addEventListener('change', refresh);
  update();

  return () => {
    window.removeEventListener('scroll', schedule);
    reduced.removeEventListener('change', refresh);
    if (frame !== undefined) cancelAnimationFrame(frame);
    paint(0);
  };
}
