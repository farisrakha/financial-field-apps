import { describe, expect, it, vi } from 'vitest';

import type { ArticleSummary, CategoryNode, MenuItem, ProductSection } from '@/types';

vi.mock('./articles', () => ({ getArticlesInCategories: vi.fn() }));
vi.mock('./categories', () => ({ getCategoryTree: vi.fn() }));
vi.mock('./comparison', () => ({
	getComparisonSections: vi.fn(),
	isComparisonEnabled: vi.fn(),
}));
vi.mock('./navigation', () => ({ getSiteNavigation: vi.fn() }));

const { buildMainMenu } = await import('./menu');

const pajak: CategoryNode = {
	id: 'cat-1',
	slug: 'pajak',
	name: 'Pajak',
	parentSlug: null,
	parentName: null,
	description: null,
	navOrder: 1,
	children: [{ id: 'cat-2', slug: 'pph', name: 'PPh', parentSlug: 'pajak', parentName: 'Pajak' }],
};
const investasi: CategoryNode = {
	id: 'cat-3',
	slug: 'investasi',
	name: 'Investasi',
	parentSlug: null,
	parentName: null,
	description: null,
	navOrder: 2,
	children: [],
};

function section(overrides: Partial<ProductSection>): ProductSection {
	return {
		id: overrides.slug ?? 's',
		slug: 's',
		name: 'S',
		parentSlug: null,
		parentName: null,
		description: null,
		navOrder: 1,
		children: [],
		productCount: 1,
		seo: null,
		...overrides,
	};
}

const pinjaman: CategoryNode = { ...investasi, id: 'cat-4', slug: 'pinjaman', name: 'Pinjaman' };

const ITEMS: MenuItem[] = [
	{ label: 'Berita', url: '/terbaru', categories: [pinjaman, pajak, investasi] },
	{ label: 'Edukasi', url: null, categories: [pajak] },
	{ label: 'Produk', url: '/penyedia', categories: [] },
	{ label: 'Bandingkan', url: '/bandingkan', categories: [] },
	{ label: 'Kalkulator', url: '/kalkulator/cicilan-kredit', categories: [] },
	{ label: 'Kamus', url: '/kamus-keuangan', categories: [] },
	{ label: 'Suara', url: '/suara', categories: [] },
];

const SECTIONS = [
	section({
		slug: 'pinjaman',
		name: 'Pinjaman',
		children: [
			{
				id: 'b',
				slug: 'jaminan-bpkb',
				name: 'Jaminan BPKB',
				parentSlug: 'pinjaman',
				parentName: 'Pinjaman',
			},
		],
	}),
	section({
		slug: 'jaminan-bpkb',
		name: 'Jaminan BPKB',
		parentSlug: 'pinjaman',
		parentName: 'Pinjaman',
	}),
];

const tree = [pajak, investasi, pinjaman];
const latest = {
	pajak: [{ slug: 'cara-lapor-spt', title: 'Cara lapor SPT' } as ArticleSummary],
};

describe('buildMainMenu (ADR-0022, 2026-11-30 feedback)', () => {
	it('makes every first-row entry a link to its own page, in the CMS order', () => {
		const menu = buildMainMenu({ items: ITEMS, tree, sections: SECTIONS, latest });
		expect(menu.map((entry) => `${entry.kind}:${entry.label}:${entry.href}`)).toEqual([
			'topics:Berita:/terbaru',
			'link:Edukasi:/kategori/pajak',
			'link:Produk:/penyedia',
			'link:Bandingkan:/bandingkan',
			'link:Kalkulator:/kalkulator/cicilan-kredit',
			'link:Kamus:/kamus-keuangan',
			'link:Suara:/suara',
		]);
		// Only the comparison entry is highlighted (client request; CMS-32 pending).
		expect(menu.filter((entry) => entry.highlighted).map((entry) => entry.label)).toEqual([
			'Bandingkan',
		]);
	});

	it("lists Berita's topics in category_ref order with their tools and latest articles", () => {
		const [berita] = buildMainMenu({ items: ITEMS, tree, sections: SECTIONS, latest });
		const topics = berita?.kind === 'topics' ? berita.topics : [];
		expect(topics.map((topic) => topic.slug)).toEqual(['pinjaman', 'pajak', 'investasi']);
		expect(topics[0]?.tools).toEqual([
			{ label: 'Bandingkan Pinjaman', href: '/bandingkan/pinjaman' },
			{ label: 'Bandingkan Jaminan BPKB', href: '/bandingkan/jaminan-bpkb' },
			{ label: 'Kalkulator Cicilan Kredit', href: '/kalkulator/cicilan-kredit' },
		]);
		expect(topics[1]?.tools).toEqual([]);
		expect(topics[1]?.latest).toEqual([
			{ label: 'Cara lapor SPT', href: '/artikel/cara-lapor-spt' },
		]);
		expect(topics[2]?.latest).toEqual([]);
	});

	it('leaves Bandingkan and the topic tools out while comparison is off (p3 AC2)', () => {
		const menu = buildMainMenu({ items: ITEMS, tree, sections: null });
		expect(menu.map((entry) => entry.label)).not.toContain('Bandingkan');
		const berita = menu[0];
		expect(berita?.kind === 'topics' && berita.topics.flatMap((topic) => topic.tools)).toEqual(
			[],
		);
	});

	it('falls back to the topic tree and Tentang Kami without a CMS menu', () => {
		const menu = buildMainMenu({ items: [], tree, sections: null });
		expect(menu.map((entry) => `${entry.kind}:${entry.label}`)).toEqual([
			'topics:Berita',
			'link:Tentang Kami',
		]);
	});

	it('refuses external or protocol-relative URLs', () => {
		const menu = buildMainMenu({
			items: [
				{ label: 'Luar', url: 'https://example.com', categories: [] },
				{ label: 'Relatif', url: '//example.com', categories: [] },
			],
			tree: [],
			sections: null,
		});
		expect(menu.map((entry) => entry.label)).toEqual(['Tentang Kami']);
	});
});
