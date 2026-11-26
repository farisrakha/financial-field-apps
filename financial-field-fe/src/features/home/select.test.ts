import { describe, expect, it } from 'vitest';

import { summary } from '@/components/__fixtures__/domain';

import { selectHomeStories } from './select';

describe('selectHomeStories (REQ-HOME-001/002, draft02)', () => {
	const latest = Array.from({ length: 14 }, (_, index) =>
		summary({ id: `l${index}`, slug: `l${index}` }),
	);
	const ids = (articles: { id: string }[]) => articles.map((a) => a.id);

	it('falls back to the latest when nothing is featured', () => {
		const stories = selectHomeStories([], latest);
		expect(stories.lead?.id).toBe('l0');
		expect(stories.picks).toEqual([]);
		expect(ids(stories.river)).toEqual(['l1', 'l2', 'l3', 'l4', 'l5', 'l6']);
		expect(ids(stories.popular)).toEqual(['l7', 'l8', 'l9']);
	});

	it('takes lead, picks and popular from featured and never repeats an article', () => {
		const featured = [latest[3]!, latest[0]!, summary({ id: 'f2', slug: 'f2' }), latest[9]!];
		const stories = selectHomeStories(featured, latest);
		expect(stories.lead?.id).toBe('l3');
		expect(ids(stories.picks)).toEqual(['l0', 'f2']);
		expect(ids(stories.popular)[0]).toBe('l9');
		const all = [stories.lead!, ...stories.picks, ...stories.river, ...stories.popular];
		expect(new Set(ids(all)).size).toBe(all.length);
		expect(stories.river).toHaveLength(6);
		expect(stories.popular).toHaveLength(3);
	});

	it('never leads with a video article', () => {
		const video = summary({
			id: 'v',
			slug: 'v',
			video: { provider: 'youtube', id: 'abc' },
		});
		const stories = selectHomeStories([video, latest[1]!], latest);
		expect(stories.lead?.id).toBe('l1');
		expect(ids(stories.picks)).toContain('v');
	});

	it('skips articles without a slug or title', () => {
		expect(selectHomeStories([summary({ slug: '' })], []).lead).toBeNull();
	});
});
