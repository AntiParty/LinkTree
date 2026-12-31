// Everything you're likely to change lives in this file.

// Adds the folder the site is served from, so links work with or without a domain.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const local = (path: string) => base + path;

export const name = 'Antiparty';
export const tagline = 'Finals content creator';

// The icon row on the link page. Each icon is a file in src/icons.
export const profiles = [
  { label: 'TikTok', icon: 'tiktok', detail: '@antiparty', url: 'https://www.tiktok.com/@antiparty' },
  { label: 'YouTube', icon: 'youtube', detail: '@Antiparty', url: 'https://www.youtube.com/channel/UCou82Q2T0gKgy2iD1RgNIOg' },
  { label: 'Twitch', icon: 'twitch', detail: 'antiparty', url: 'https://www.twitch.tv/antiparty' },
  { label: 'X', icon: 'x', detail: '@AntipartyGG', url: 'https://x.com/AntipartyGG' },
];

// The buttons below the icons, in order. icon and note are optional.
export const buttons = [
  { label: 'Marvel Rivals graphics tutorial', note: 'Watch on YouTube', icon: 'youtube', url: 'https://www.youtube.com/watch?v=5raPRGDeESk' },
  { label: 'Discord', note: 'Free to join', icon: 'discord', url: 'https://discord.gg/acykT9x7QT' },
  { label: 'GutzyAiden mousepads', url: 'https://gutzyaiden.com/antiparty' },
];

export const github = 'https://github.com/AntiParty';

// Shown until the live numbers load, or if they can't.
export const savedStats = {
  date: '31 December 2026',
  streamers: 107,
  commands: 6874,
  downloads: 639,
  modDownloads: 19163,
};

// FinalsRS, AntiSnipe and SpawnTracker have their own sections in src/pages/dev/index.astro.
export const projects = [
  {
    name: 'Confluence',
    url: 'https://github.com/AntiParty/AntiSnipe-MultiChat',
    text: 'Every stream chat in one window',
  },
  {
    name: 'TTX Extension',
    url: 'https://github.com/AntiParty/ttx-extension',
    text: 'ttx.gg stock prices on Twitch streams',
  },
];

// Posts that live on other sites. They're listed with the ones in src/content/posts.
const antisnipe = 'https://antisnipe.com/blog/';
export const outsidePosts = [
  { title: 'AntiSnipe is now free: why, and what I learned', date: '2026-12-24', url: antisnipe + 'why-antisnipe-is-free' },
  { title: 'AntiSnipe 2.7.4: OBS delay and multistream updates', date: '2026-07-19', url: antisnipe + 'whats-new-antisnipe-2-7-4' },
  { title: 'OBS split audio: Twitch VOD track and YouTube setup', date: '2026-05-15', url: antisnipe + 'obs-split-audio-for-streams-and-vods' },
  { title: 'Lightweight OBS stream delay: the AntiSnipe Tauri rebuild', date: '2026-04-16', url: antisnipe + 'rebuilt-from-scratch-tauri' },
  { title: 'Multistream from OBS without re-encoding', date: '2026-03-16', url: antisnipe + 'how-to-multistream-without-losing-quality' },
  { title: 'OBS stream delay: settings and changes while live', date: '2026-03-16', url: antisnipe + 'stream-delay-competitive-gaming-guide' },
  { title: 'What is stream sniping? How stream delay helps', date: '2026-03-16', url: antisnipe + 'what-is-stream-sniping' },
];
