import type { SiteNavigationEntry } from './types';

/** The second header row, in the client's order (2026-11-30 feedback). */
const TOPICS = [
	'tabungan',
	'pinjaman',
	'investasi',
	'asuransi',
	'bisnis',
	'karier',
	'hari-tua',
	'pajak',
];

/**
 * The Site Navigation single type (ADR-0022). `menu_item` is the header's
 * first row in the owner's order (2026-11-30 feedback), in the CMS developer's
 * `navigation.menu-item` shape: every entry links to its own page; Berita's
 * `category_ref` is the second row of topics. `featured_articles` are the home
 * page's lead story candidates, lead first (PRP-0002.p1 §S4.4).
 */
export const SITE_NAVIGATION: SiteNavigationEntry = {
	menu_item: [
		{ label: 'Berita', url: '/terbaru', category_ref: TOPICS },
		{ label: 'Edukasi', category_ref: ['edukasi'] },
		{ label: 'Produk', url: '/penyedia' },
		{ label: 'Bandingkan', url: '/bandingkan' },
		{ label: 'Kalkulator', url: '/kalkulator/cicilan-kredit' },
		{ label: 'Kamus', url: '/kamus-keuangan' },
		{ label: 'Suara', url: '/suara' },
	],
	featured_articles: [
		'cara-membaca-slip-gaji-pph-21',
		'asuransi-jiwa-berjangka-atau-seumur-hidup',
		'investasi-rutin-reksa-dana-pemula',
		'berapa-besar-dana-darurat',
	],
};
