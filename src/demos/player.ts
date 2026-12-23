import type { Demo } from './types';

const REPLAY_DELAY_MS = 400;
const VISIBLE = 0.95;

/** The player owns the clock and the controls. The demo only draws `(t, value)`. */
export function createPlayer(root: HTMLElement, demo: Demo) {
  const get = <T extends Element>(name: string) => root.querySelector<T & HTMLElement>(`[data-${name}]`)!;
  const stage = get<HTMLDivElement>('stage');
  const cause = get<HTMLInputElement>('cause');
  const output = get<HTMLOutputElement>('cause-value');
  const description = get<HTMLParagraphElement>('describe');
  const announcer = get<HTMLParagraphElement>('announce');
  // Both are left out of the page when the demo has no playback.
  const button = root.querySelector<HTMLButtonElement>('[data-play]');
  const timeline = root.querySelector<HTMLInputElement>('[data-timeline]');

  const duration = demo.durationMs;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let t = reducedMotion.matches ? duration : 0;
  let request = 0;
  let replayTimer = 0;
  let autoplayPending = duration > 0 && !reducedMotion.matches;
  let inView = false;

  const playing = () => request !== 0;
  const seconds = (value: number) => value.toFixed(1);

  function draw() {
    const value = cause.valueAsNumber;
    stage.innerHTML = demo.svg(t, value);
    if (timeline) {
      timeline.value = String(t);
      timeline.setAttribute('aria-valuetext', `${seconds(t / 1000)} of ${seconds(duration / 1000)} seconds`);
    }
    root.dataset.t = String(Math.round(t));
    root.dataset.state = playing() ? 'playing' : t >= duration ? 'ended' : 'paused';
    if (button) button.textContent = playing() ? 'Pause' : t >= duration ? 'Replay' : 'Play';
  }

  function showValue() {
    const value = cause.valueAsNumber;
    output.textContent = demo.cause.format(value);
    cause.setAttribute('aria-valuetext', demo.cause.speak(value));
    description.textContent = demo.describe(value);
  }

  function stop() {
    cancelAnimationFrame(request);
    request = 0;
  }

  function cancelScheduled() {
    autoplayPending = false;
    clearTimeout(replayTimer);
  }

  function play(from: number) {
    stop();
    if (document.hidden) return;
    const start = performance.now();
    t = from;
    const tick = (now: number) => {
      t = Math.min(duration, from + Math.max(0, now - start));
      request = t < duration ? requestAnimationFrame(tick) : 0;
      draw();
    };
    request = requestAnimationFrame(tick);
    draw();
  }

  function autoplay() {
    if (!autoplayPending || !inView || document.hidden) return;
    autoplayPending = false;
    play(0);
  }

  button?.addEventListener('click', () => {
    cancelScheduled();
    if (playing()) {
      stop();
      draw();
    } else {
      play(t >= duration ? 0 : t);
    }
  });

  timeline?.addEventListener('input', () => {
    cancelScheduled();
    stop();
    t = timeline.valueAsNumber;
    draw();
  });

  cause.addEventListener('input', () => {
    cancelScheduled();
    stop();
    const { showAt, playFrom } = demo.onChange(cause.valueAsNumber);
    t = reducedMotion.matches ? duration : showAt;
    showValue();
    draw();
    if (!reducedMotion.matches && playFrom < duration) {
      replayTimer = window.setTimeout(() => play(playFrom), REPLAY_DELAY_MS);
    }
  });

  cause.addEventListener('change', () => {
    announcer.textContent = demo.describe(cause.valueAsNumber);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearTimeout(replayTimer);
      if (playing()) {
        stop();
        draw();
      }
    } else {
      autoplay();
    }
  });

  // The trace sits at the bottom, so wait for nearly all of the drawing (or a full screen of it).
  new IntersectionObserver(
    ([entry]) => {
      inView =
        entry.isIntersecting &&
        (entry.intersectionRatio >= VISIBLE ||
          entry.intersectionRect.height >= window.innerHeight * VISIBLE);
      autoplay();
    },
    { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
  ).observe(stage);

  showValue();
  draw();
  root.classList.add('is-live');
}
