import { CALCULATORS, routes } from '@/lib/routes';
import type {
	ArticleSummary,
	CategoryNode,
	MainMenuEntry,
	MenuItem,
	MenuLink,
	MenuTopic,
	ProductSection,
} from '@/types';

import { getArticlesInCategories } from './articles';
import { getCategoryTree } from './categories';
import { getComparisonSections, isComparisonEnabled } from './comparison';
import { getSiteNavigation } from './navigation';

/** How many latest articles a topic panel lists. */
const PANEL_ARTICLES = 3;

/** ponytail: the only calculator is for loans; make this a CMS field when more arrive. */
const CALCULATOR_TOPICS = new Set(['pinjaman']);

export type MenuSources = {
	items: MenuItem[];
	tree: CategoryNode[];
	/** Null when comparison is off: Bandingkan and the topic tools are left out (PRP-0002.p3 AC2). */
	sections: ProductSection[] | null;
	/** Latest articles per topic slug, newest first. */
	latest?: Record<string, ArticleSummary[]>;
};

function isLocal(url: string) {
	return url.startsWith('/') && !url.startsWith('//');
}

/** A topic's tools: its comparison section and sub-sections, and its calculator. */
function toolsFor(topic: CategoryNode, sections: ProductSection[] | null): MenuLink[] {
	if (!sections) {
		return [];
	}
	const section = sections.find((candidate) => candidate.slug === topic.slug);
	const compare = section
		? [section, ...sections.filter((candidate) => candidate.parentSlug === section.slug)].map(
				(entry) => ({
					label: `Bandingkan ${entry.name}`,
					href: routes.comparisonSection(entry.slug),
				}),
			)
		: [];
	const calculators = CALCULATOR_TOPICS.has(topic.slug)
		? CALCULATORS.map((calculator) => ({
				label: `Kalkulator ${calculator.label}`,
				href: calculator.href,
			}))
		: [];
	return [...compare, ...calculators];
}

function entryFor(item: MenuItem, sources: MenuSources): MainMenuEntry | null {
	const label = item.label.trim();
	if (!label) {
		return null;
	}
	const url = item.url?.trim() ?? '';
	if (item.categories.length > 1) {
		// The second row, in the CMS order of category_ref.
		const topics: MenuTopic[] = item.categories.flatMap((category) => {
			const node = sources.tree.find((candidate) => candidate.slug === category.slug);
			return node
				? [
						{
							...node,
							tools: toolsFor(node, sources.sections),
							latest: (sources.latest?.[node.slug] ?? []).map((article) => ({
								label: article.title,
								href: routes.article(article.slug),
							})),
						},
					]
				: [];
		});
		return topics.length > 0
			? { kind: 'topics', label, href: isLocal(url) ? url : routes.latest(), topics }
			: null;
	}
	if (url === routes.comparisonIndex()) {
		// menu_item has no highlight field yet (asked as CMS-32 `is_highlighted`);
		// until then the comparison entry is the highlighted one, by its URL.
		return sources.sections && sources.sections.length > 0
			? { kind: 'link', label, href: url, highlighted: true }
			: null;
	}
	if (isLocal(url)) {
		return { kind: 'link', label, href: url };
	}
	const category = item.categories[0];
	const node = category && sources.tree.find((candidate) => candidate.slug === category.slug);
	return node ? { kind: 'link', label, href: routes.category(node) } : null;
}

/**
 * The header menu from the Site Navigation entries (ADR-0022, 2026-11-30
 * feedback). Every entry is a link to its own page; the entry with several
 * categories (Berita) also lists the topics of the second row. Entries whose
 * data is missing are left out. With no menu in the CMS, the topic tree and
 * Tentang Kami are the fallback.
 */
export function buildMainMenu(sources: MenuSources): MainMenuEntry[] {
	const entries = sources.items.flatMap((item) => entryFor(item, sources) ?? []);
	if (entries.length > 0) {
		return entries;
	}
	const fallback =
		sources.tree.length > 1
			? entryFor({ label: 'Berita', url: routes.latest(), categories: sources.tree }, sources)
			: null;
	return [
		...(fallback ? [fallback] : []),
		{ kind: 'link', label: 'Tentang Kami', href: routes.about() },
	];
}

/** Loads what the menu needs and builds it; the root layout calls this once per render. */
export async function getMainMenu(tree?: CategoryNode[]): Promise<MainMenuEntry[]> {
	const comparisonOn = isComparisonEnabled();
	const [navigation, categoryTree, sections] = await Promise.all([
		getSiteNavigation(),
		tree ? Promise.resolve(tree) : getCategoryTree(),
		comparisonOn ? getComparisonSections() : Promise.resolve(null),
	]);
	const topicSlugs = new Set(
		navigation.menuItems
			.filter((item) => item.categories.length > 1)
			.flatMap((item) => item.categories.map((category) => category.slug)),
	);
	// ponytail: one cached query per topic (8 today); group into one query if it shows in build time.
	const latest = Object.fromEntries(
		await Promise.all(
			categoryTree
				.filter((node) => topicSlugs.has(node.slug))
				.map(async (node) => {
					const slugs = [node.slug, ...node.children.map((child) => child.slug)];
					const page = await getArticlesInCategories(slugs, 1, PANEL_ARTICLES);
					return [node.slug, page.items] as const;
				}),
		),
	);
	return buildMainMenu({ items: navigation.menuItems, tree: categoryTree, sections, latest });
}

/** The footer's tool links (REQ-CMP-014): every comparison section, providers, the calculator. */
export function comparisonFooterLinks(sections: ProductSection[]): MenuLink[] {
	const leaves = sections.filter((section) => section.children.length === 0);
	if (leaves.length === 0) {
		return [];
	}
	return [
		...leaves.map((section) => ({
			label: `Bandingkan ${section.name}`,
			href: routes.comparisonSection(section.slug),
		})),
		{ label: 'Penyedia', href: routes.providers() },
		...CALCULATORS.map((calculator) => ({
			label: `Kalkulator ${calculator.label}`,
			href: calculator.href,
		})),
	];
}
