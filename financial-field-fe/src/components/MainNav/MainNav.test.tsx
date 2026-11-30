// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { menuFixture } from '@/components/__fixtures__/domain';

import { MainNav } from './MainNav';

let pathname = '/';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));

describe('MainNav (ADR-0022, 2026-11-30 feedback)', () => {
	it('renders every entry as a link to its own page, no dropdowns', () => {
		render(<MainNav entries={menuFixture} />);
		const nav = screen.getByRole('navigation', { name: 'Utama' });
		expect(
			[...nav.querySelectorAll('a')].map((link) => [
				link.textContent,
				link.getAttribute('href'),
			]),
		).toEqual([
			['Berita', '/terbaru'],
			['Bandingkan', '/bandingkan'],
			['Kamus', '/kamus-keuangan'],
		]);
		expect(screen.queryAllByRole('button')).toHaveLength(0);
	});

	it('marks the current page, including its sub-pages', () => {
		pathname = '/bandingkan/kredit-mobil';
		render(<MainNav entries={menuFixture} />);
		expect(screen.getByRole('link', { name: 'Bandingkan' })).toHaveAttribute(
			'aria-current',
			'page',
		);
		expect(screen.getByRole('link', { name: 'Berita' })).not.toHaveAttribute('aria-current');
		pathname = '/';
	});
});
