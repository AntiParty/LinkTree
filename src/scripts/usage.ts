import { countUp } from './count';

// Replaces the saved numbers with live ones. If a source fails, its saved numbers stay.
async function getJson(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`${url} returned ${res.status}`);
  return res.json();
}

async function finalsrs() {
  const stats = await getJson('https://finalsrs.com/stats.json');
  return { streamers: stats.userCount, commands: stats.commandsProcessed };
}

// Only installers count: releases also hold update files that the app fetches by itself.
async function antisnipe() {
  const repos = ['AntiSnipe/AntiSnipe', 'AntiParty/obs-live-delay-download'];
  const releases = await Promise.all(
    repos.map((repo) => getJson(`https://api.github.com/repos/${repo}/releases?per_page=100`)),
  );
  const downloads = releases
    .flat()
    .flatMap((release) => release.assets)
    .filter((asset) => asset.name.endsWith('.exe'))
    .reduce((sum, asset) => sum + asset.download_count, 0);
  return { downloads };
}

const setCommands = countUp(document.querySelector<HTMLElement>('[data-stat="commands"]')!);

async function show(source: string, load: () => Promise<Record<string, number>>) {
  const box = document.querySelector(`[data-source="${source}"]`)!;
  try {
    const stats = await load();
    if (!Object.values(stats).every((v) => Number.isFinite(v) && v > 0)) throw new Error('Unexpected numbers');
    for (const [key, value] of Object.entries(stats)) {
      if (key === 'commands') setCommands(value);
      else box.querySelector(`[data-stat="${key}"]`)!.textContent = value.toLocaleString('en-US');
    }
    box.querySelector('.asof')!.textContent = 'Live count';
  } catch (error) {
    console.warn(`Showing saved numbers for ${source}:`, error);
  }
}

show('finalsrs', finalsrs);
show('antisnipe', antisnipe);

// Pick up new commands while someone has the page open.
setInterval(() => {
  if (!document.hidden) show('finalsrs', finalsrs);
}, 60_000);
