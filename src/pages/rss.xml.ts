import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
	const posts = await getCollection('blog');
	return rss({
		title: 'Luis Montoto — Blog',
		description:
			'Dev blog by Luis Montoto: full-stack development, TDD, React, Node.js and project devlogs.',
		site: context.site!,
		items: posts
			.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
			.map((post) => ({
				title: post.data.title,
				description: post.data.description,
				pubDate: post.data.pubDate,
				link: `/blog/${post.id}/`,
				categories: post.data.tags,
			})),
	});
}
