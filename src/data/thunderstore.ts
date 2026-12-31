import { savedStats } from './site';

// Thunderstore doesn't allow other sites to read this from a visitor's browser,
// so it's fetched while the site is built. The saved number is the fallback.
async function load() {
  try {
    const res = await fetch('https://thunderstore.io/api/v1/package-metrics/Antiparty/SpawnTracker/', {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Thunderstore returned ${res.status}`);
    const { downloads } = await res.json();
    if (!Number.isFinite(downloads) || downloads <= 0) throw new Error('Unexpected number');
    const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    return { downloads: downloads as number, date };
  } catch (error) {
    console.warn('Using the saved SpawnTracker number:', error);
    return { downloads: savedStats.modDownloads, date: savedStats.date };
  }
}

export const spawnTracker = await load();
