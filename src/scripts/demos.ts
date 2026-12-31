// The clickable examples on /dev.
function onChoose(name: string, choose: (demo: HTMLElement, button: HTMLButtonElement) => void) {
  const demo = document.querySelector<HTMLElement>(`[data-demo="${name}"]`)!;
  const buttons = demo.querySelectorAll('button');
  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      choose(demo, button);
    }),
  );
}

onChoose('chat', (demo, button) => {
  demo.querySelector('[data-said]')!.textContent = button.textContent;
  demo.querySelector('p [data-reply]')!.textContent = button.dataset.reply!;
});

onChoose('delay', (demo, button) => {
  const seconds = Number(button.dataset.seconds);
  const back = (seconds / Number(demo.dataset.longest)) * 100;
  demo.querySelector<HTMLElement>('.viewers')!.style.transform = `translateX(-${back}%)`;
  demo.querySelector('[data-says]')!.textContent = seconds
    ? `Viewers are ${seconds} seconds behind`
    : 'Viewers see your game live';
});

const overlay = document.querySelector<HTMLElement>('[data-demo="overlay"]')!;

function setCounter(counter: HTMLElement, value: number) {
  const { total, step } = counter.dataset;
  counter.querySelector('[data-now]')!.textContent = String(value);
  const end = Number(step) < 0 ? 0 : Number(total);
  overlay.querySelector<HTMLButtonElement>(`[data-use="${counter.dataset.counter}"]`)!.disabled = value === end;
}

overlay.addEventListener('click', (event) => {
  const button = (event.target as HTMLElement).closest('button');
  if (!button) return;
  if (button.hasAttribute('data-reset')) {
    overlay.querySelectorAll<HTMLElement>('[data-counter]').forEach((c) => setCounter(c, Number(c.dataset.start)));
    return;
  }
  const counter = overlay.querySelector<HTMLElement>(`[data-counter="${button.dataset.use}"]`)!;
  setCounter(counter, Number(counter.querySelector('[data-now]')!.textContent) + Number(counter.dataset.step));
});
