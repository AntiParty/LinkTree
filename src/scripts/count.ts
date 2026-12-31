// Counts a number up from 0 the first time it's on screen, then on to any later value.
const duration = 4000;
const format = (value: number) => Math.round(value).toLocaleString('en-US');

export function countUp(el: HTMLElement) {
  let target = Number(el.textContent!.replaceAll(',', ''));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return (value: number) => { el.textContent = format(value); };
  }

  let shown = 0;
  let seen = false;
  let running = false;
  el.textContent = '0';

  function run() {
    if (running || !seen || shown === target) return;
    running = true;
    const from = shown;
    const start = performance.now();
    requestAnimationFrame(function step(now) {
      const t = Math.min(Math.max((now - start) / duration, 0), 1);
      shown = from + (target - from) * (1 - (1 - t) ** 3);
      el.textContent = format(shown);
      if (t < 1) return requestAnimationFrame(step);
      running = false;
    });
  }

  new IntersectionObserver((entries, observer) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    seen = true;
    run();
  }).observe(el);

  return (value: number) => {
    target = value;
    run();
  };
}
