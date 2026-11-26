import type { ArticleSummary } from '@/types';

export type HomeStories = {
	/** The dark hero. Never a video article (draft02: no video on the main page). */
	lead: ArticleSummary | null;
	/** Editor's picks shown inside the hero. */
	picks: ArticleSummary[];
	/** "Terbaru": the latest articles not shown above. */
	river: ArticleSummary[];
	/** "Populer Minggu Ini". */
	popular: ArticleSummary[];
};

const PICK_COUNT = 2;
const RIVER_COUNT = 6;
const POPULAR_COUNT = 3;

/**
 * REQ-HOME-001/002, draft02 (2026-11-23): lead = first featured article that is
 * not a video (else the latest such), picks = the next featured, the river =
 * the latest, popular = the rest of the featured list topped up from the
 * latest. No article appears twice.
 */
export function selectHomeStories(
	featured: ArticleSummary[],
	latest: ArticleSummary[],
): HomeStories {
	const valid = (article: ArticleSummary) => Boolean(article.slug && article.title);
	const featuredValid = featured.filter(valid);
	const latestValid = latest.filter(valid);
	const used = new Set<string>();

	const take = (from: ArticleSummary[], count: number, ok = (_: ArticleSummary) => true) => {
		const picked: ArticleSummary[] = [];
		for (const article of from) {
			if (picked.length >= count) {
				break;
			}
			if (!used.has(article.id) && ok(article)) {
				used.add(article.id);
				picked.push(article);
			}
		}
		return picked;
	};

	const notVideo = (article: ArticleSummary) => !article.video;
	const lead = take(featuredValid, 1, notVideo)[0] ?? take(latestValid, 1, notVideo)[0] ?? null;
	const picks = take(featuredValid, PICK_COUNT);
	const river = take(latestValid, RIVER_COUNT);
	// ponytail: "popular" = the editor's list until a GA4 top-pages feed exists.
	const popular = take(featuredValid, POPULAR_COUNT);
	popular.push(...take(latestValid, POPULAR_COUNT - popular.length));

	return { lead, picks, river, popular };
}
