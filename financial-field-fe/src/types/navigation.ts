import type { ArticleSummary } from './article';
import type { CategoryNode, CategorySummary } from './category';

/** One `navigation.menu-item`: a label, a URL, and the categories it refers to. */
export type MenuItem = {
	label: string;
	url: string | null;
	categories: CategorySummary[];
};

export type SiteNavigation = {
	menuItems: MenuItem[];
	featuredArticles: ArticleSummary[];
};

export type MenuLink = { label: string; href: string };

/**
 * A tier-2 topic (2026-11-30 header feedback): its sub-categories, plus the
 * tools and latest articles its mega panel shows.
 */
export type MenuTopic = CategoryNode & { tools: MenuLink[]; latest: MenuLink[] };

/**
 * One entry of the header's first row (ADR-0022, 2026-11-30): every entry is a
 * link to its own page. The `topics` entry (Berita) also feeds the second row.
 * `highlighted` draws the entry as a filled button (the client's request for
 * Bandingkan, SPC-ui-design-system MainNav).
 */
export type MainMenuEntry = { label: string; href: string; highlighted?: boolean } & (
	{ kind: 'topics'; topics: MenuTopic[] } | { kind: 'link' }
);
