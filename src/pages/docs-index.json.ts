// Machine-readable search index of the whole help center, served at
// https://docs.pragmateach.com/docs-index.json.
//
// Eli (pragmateach-backend, search_platform_documentation) fetches this file at
// runtime and searches it, so docs deploys and backend deploys are independent
// and the assistant never answers from a stale copy. Keep the shape stable:
// the backend decodes it (internal/adapter/outbound/docssite).
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://docs.pragmateach.com';
const LOCALES = ['en', 'de'];

// GitHub-style heading slug, matching the ids Starlight puts on headings.
function slugify(heading: string): string {
	return heading
		.toLowerCase()
		.trim()
		.replace(/[^\p{L}\p{N}\s_-]/gu, '')
		.replace(/\s/g, '-');
}

// Strip MDX-only syntax so the text reads as plain markdown to the model.
function cleanMdx(body: string): string {
	return body
		.replace(/^import\s.+$/gm, '')
		.replace(/<Screenshot[\s\S]*?\/>/g, '')
		.replace(/<Step\s+title="([^"]*)"[^>]*>/g, '\n**$1**\n')
		// Any remaining JSX component tag (Aside, Walkthrough, Steps, ...): keep its text.
		.replace(/<\/?[A-Z][A-Za-z]*(\s[^>]*)?>/g, '')
		.replace(/^[ \t]+/gm, '')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
		.replace(/\n{3,}/g, '\n\n')
		.trim();
}

interface Section {
	heading: string;
	anchor: string;
	content: string;
}

function splitSections(body: string, title: string): Section[] {
	const sections: Section[] = [];
	let current: Section = { heading: title, anchor: '', content: '' };
	let inFence = false;
	for (const line of body.split('\n')) {
		if (line.trimStart().startsWith('```')) inFence = !inFence;
		const m = !inFence && /^(#{2,3})\s+(.+?)\s*#*$/.exec(line);
		if (m) {
			if (current.content.trim()) sections.push(current);
			current = { heading: m[2], anchor: slugify(m[2]), content: '' };
		} else {
			current.content += line + '\n';
		}
	}
	if (current.content.trim()) sections.push(current);
	return sections.map((s) => ({ ...s, content: s.content.trim() }));
}

export const GET: APIRoute = async () => {
	const entries = await getCollection('docs', ({ data }) => data.draft !== true);

	const pages = entries
		.filter((e) => e.id !== 'index' && !LOCALES.some((l) => e.id === `${l}/index`))
		.map((e) => {
			const first = e.id.split('/')[0];
			const locale = LOCALES.includes(first) ? first : 'es';
			return {
				id: e.id,
				locale,
				title: e.data.title,
				description: e.data.description ?? '',
				url: `${SITE}/${e.id}/`,
				sections: splitSections(cleanMdx(e.body ?? ''), e.data.title),
			};
		})
		.sort((a, b) => a.id.localeCompare(b.id));

	return new Response(
		JSON.stringify({ version: 1, generatedAt: new Date().toISOString(), pages }),
		{ headers: { 'Content-Type': 'application/json; charset=utf-8' } },
	);
};
