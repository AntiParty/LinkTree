import { getCollection } from 'astro:content';
import { outsidePosts, local } from './site';

export const publishedPosts = () => getCollection('posts', ({ data }) => !data.draft);

export async function allPosts() {
  const own = (await publishedPosts()).map((post) => ({
    title: post.data.title,
    date: post.data.date,
    url: local(`/dev/blog/${post.id}/`),
    source: '',
  }));
  const outside = outsidePosts.map((post) => ({
    title: post.title,
    date: new Date(post.date),
    url: post.url,
    source: new URL(post.url).hostname,
  }));
  return [...own, ...outside].sort((a, b) => b.date.valueOf() - a.date.valueOf());
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
