import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET(context: APIContext) {
  const entries = (await getCollection('writeups', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  return rss({
    title: `${SITE.name} — writeups`,
    description: SITE.description,
    site: context.site ?? 'https://0xmo-101.github.io',
    items: entries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.summary,
      pubDate: entry.data.date,
      link: `/writeups/${entry.id}/`,
      categories: [entry.data.category, ...entry.data.tags],
    })),
    customData: `<language>en-gb</language>`,
  });
}
