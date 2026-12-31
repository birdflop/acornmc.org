import { afterEach, expect, it, vi } from 'vite-plus/test';
import { trackPageMotion } from './page-motion';

afterEach(() => {
  vi.unstubAllGlobals();
});

function setup({ interactive = false, reduced = false } = {}) {
  const motion = Object.assign(new EventTarget(), { matches: reduced });
  const view = Object.assign(new EventTarget(), {
    scrollY: 120,
    matchMedia: () => motion,
  });
  const background = { transform: '', setProperty: vi.fn() };
  const title = { transform: '' };
  const frame = vi.fn((_callback: FrameRequestCallback) => 0);
  const cancel = vi.fn();
  vi.stubGlobal('requestAnimationFrame', frame);
  vi.stubGlobal('cancelAnimationFrame', cancel);
  vi.stubGlobal('window', view);
  vi.stubGlobal('document', {
    getElementById: (id: string) =>
      id === 'bg'
        ? { style: background }
        : { style: title, querySelector: () => (interactive ? {} : null) },
  });
  const stop = trackPageMotion();
  function scroll(y: number) {
    view.scrollY = y;
    view.dispatchEvent(new Event('scroll'));
  }
  function reduce(matches: boolean) {
    motion.matches = matches;
    motion.dispatchEvent(new Event('change'));
  }
  return { background, title, frame, cancel, stop, scroll, reduce };
}

it('keeps controls in normal flow while the background moves', () => {
  const { background, title, frame, scroll } = setup({ interactive: true });
  expect(background.transform).toBe('translateY(-40px)');
  expect(title.transform).toBe('');
  scroll(180);
  scroll(240);
  expect(frame).toHaveBeenCalledTimes(1);
  frame.mock.calls[0][0](16);
  expect(background.transform).toBe('translateY(-80px)');
  expect(title.transform).toBe('');
});

it('clears movement immediately and resumes at the current scroll position', () => {
  const { background, title, frame, cancel, scroll, reduce } = setup();
  expect(title.transform).toBe('translateY(60px)');
  scroll(180);
  reduce(true);
  expect(cancel).toHaveBeenCalledWith(0);
  expect(background.transform).toBe('');
  expect(background.setProperty).toHaveBeenLastCalledWith('--tw-blur', '');
  expect(title.transform).toBe('');
  scroll(300);
  expect(frame).toHaveBeenCalledTimes(1);
  reduce(false);
  expect(background.transform).toBe('translateY(-100px)');
  expect(background.setProperty).toHaveBeenLastCalledWith(
    '--tw-blur',
    'blur(15px)'
  );
  expect(title.transform).toBe('translateY(150px)');
  scroll(0);
  frame.mock.calls[1][0](32);
  expect(title.transform).toBe('');
});

it('can start with reduced motion and enable effects without reloading', () => {
  const { background, title, frame, scroll, reduce } = setup({ reduced: true });
  scroll(240);
  expect(frame).not.toHaveBeenCalled();
  expect(background.transform).toBe('');
  expect(title.transform).toBe('');
  reduce(false);
  expect(background.transform).toBe('translateY(-80px)');
  expect(title.transform).toBe('translateY(120px)');
});

it('releases pending work and both listeners when leaving the page', () => {
  const { title, frame, cancel, stop, scroll, reduce } = setup();
  scroll(180);
  stop?.();
  expect(cancel).toHaveBeenCalledWith(0);
  reduce(true);
  reduce(false);
  scroll(200);
  expect(frame).toHaveBeenCalledTimes(1);
  expect(title.transform).toBe('');
});
