import { expect, test } from '@playwright/test';

test('topic panel: keyboard open, Escape closes, focus returns (AC3)', async ({ page }) => {
	await page.goto('/');
	const strip = page.getByRole('navigation', { name: 'Topik berita' });
	const trigger = strip.getByRole('button', { name: 'Pajak', exact: true });
	await trigger.focus();
	await page.keyboard.press('Enter');
	await expect(trigger).toHaveAttribute('aria-expanded', 'true');
	await expect(
		strip.getByRole('link', { name: 'PPh 21 & Bukti Potong', exact: true }),
	).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(trigger).toHaveAttribute('aria-expanded', 'false');
	await expect(trigger).toBeFocused();

	await page.keyboard.press('Space');
	await expect(trigger).toHaveAttribute('aria-expanded', 'true');
	await page.mouse.click(5, 700);
	await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

test('topic panel: sub-topics, tools and latest articles; closes on navigation', async ({
	page,
}) => {
	await page.goto('/');
	const strip = page.getByRole('navigation', { name: 'Topik berita' });
	const pinjaman = strip.getByRole('button', { name: 'Pinjaman', exact: true });
	await pinjaman.click();
	await expect(strip.getByText('Terbaru di Pinjaman')).toBeVisible();
	await expect(
		strip.getByRole('link', { name: 'Bandingkan Jaminan BPKB', exact: true }),
	).toHaveAttribute('href', '/bandingkan/jaminan-bpkb');
	await strip.getByRole('link', { name: 'KPR', exact: true }).click();
	await expect(page).toHaveURL(/\/kategori\/pinjaman\/pinjaman-kpr$/);
	await expect(pinjaman).toHaveAttribute('aria-expanded', 'false');
});

test('hover alone does not open a topic panel', async ({ page }) => {
	await page.goto('/');
	const trigger = page
		.getByRole('navigation', { name: 'Topik berita' })
		.getByRole('button', { name: 'Pajak', exact: true });
	await trigger.hover();
	await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

test("the first row links to each page in the owner's order (2026-11-30 feedback)", async ({
	page,
}) => {
	await page.goto('/');
	const nav = page.getByRole('navigation', { name: 'Utama' });
	const links = nav.getByRole('link');
	await expect(links).toHaveText(['Berita', 'Edukasi', 'Produk', 'Kalkulator', 'Kamus', 'Suara']);
	await expect(nav.getByRole('button')).toHaveCount(0);
	await expect(nav.getByRole('link', { name: 'Berita' })).toHaveAttribute('href', '/terbaru');

	// Next to the wordmark, not pushed to the far right.
	const wordmark = await page
		.getByRole('banner')
		.getByRole('link', { name: /Beranda/ })
		.boundingBox();
	const first = await links.first().boundingBox();
	expect(first!.x - (wordmark!.x + wordmark!.width)).toBeLessThan(160);

	await expect(
		page.getByRole('navigation', { name: 'Topik berita' }).getByRole('button'),
	).toHaveText([
		'Tabungan',
		'Pinjaman',
		'Investasi',
		'Asuransi',
		'Bisnis',
		'Karier',
		'Hari Tua',
		'Pajak',
	]);
});

test('no search in the header or the mobile menu; /cari still works (client request)', async ({
	page,
}) => {
	await page.goto('/');
	await expect(page.getByRole('banner').getByRole('search')).toHaveCount(0);

	// Mobile (2026-11-19): no search icon in the header bar, no field in the Menu sheet.
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/');
	const banner = page.getByRole('banner');
	await expect(banner.getByRole('link', { name: 'Cari' })).toHaveCount(0);
	await expect(banner.locator('a[href^="/cari"]')).toHaveCount(0);
	await page.getByRole('button', { name: 'Menu' }).click();
	const sheet = page.getByRole('dialog', { name: 'Menu' });
	await expect(sheet).toBeVisible();
	await expect(sheet.getByRole('search')).toHaveCount(0);
	await expect(sheet.getByRole('searchbox')).toHaveCount(0);

	const response = await page.goto('/cari?q=pajak');
	expect(response?.status()).toBe(200);
	await expect(page.getByRole('main').getByRole('searchbox')).toBeVisible();
});

test('skip link moves focus to the content (REQ-A11Y-002)', async ({ page }) => {
	await page.goto('/');
	await page.keyboard.press('Tab');
	await expect(page.getByRole('link', { name: 'Langsung ke konten' })).toBeFocused();
});

test('Bandingkan is the one button, at the far right on desktop and mobile (2026-11-30)', async ({
	page,
}) => {
	const filled = 'rgb(0, 58, 160)';
	const paper = 'rgb(255, 255, 255)';

	await page.setViewportSize({ width: 1280, height: 800 });
	await page.goto('/');
	const banner = page.getByRole('banner');
	const cta = banner.getByRole('link', { name: 'Bandingkan', exact: true });
	await expect(cta).toHaveCSS('background-color', filled);
	await expect(cta).toHaveCSS('color', paper);
	await expect(cta).toHaveAttribute('href', '/bandingkan');
	// After every content link, at the row's right end.
	const nav = page.getByRole('navigation', { name: 'Utama' });
	const lastLink = await nav.getByRole('link').last().boundingBox();
	const box = await cta.boundingBox();
	expect(box!.x).toBeGreaterThan(lastLink!.x + lastLink!.width);
	expect(1280 - (box!.x + box!.width)).toBeLessThan(80);
	for (const name of ['Berita', 'Edukasi', 'Produk', 'Suara']) {
		await expect(nav.getByRole('link', { name, exact: true })).not.toHaveCSS(
			'background-color',
			filled,
		);
	}

	// Phones: visible in the header bar without opening the Menu, and in the sheet.
	await page.setViewportSize({ width: 390, height: 844 });
	await expect(cta).toBeVisible();
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
		true,
	);
	await page.getByRole('button', { name: 'Menu' }).click();
	const row = page
		.getByRole('dialog', { name: 'Menu' })
		.getByRole('link', { name: 'Bandingkan', exact: true });
	await expect(row).toHaveCSS('background-color', filled);
});

test('topic strip: the topics in the second header row, swipeable on phones (draft02)', async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/');
	const strip = page.getByRole('navigation', { name: 'Topik berita' });
	await expect(strip.getByRole('link', { name: 'Pajak', exact: true })).toHaveAttribute(
		'href',
		'/kategori/pajak',
	);
	const row = strip.getByRole('list');
	const scrolls = await row.evaluate((el) => el.scrollWidth > el.clientWidth);
	expect(scrolls).toBe(true);
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
		true,
	);
});
