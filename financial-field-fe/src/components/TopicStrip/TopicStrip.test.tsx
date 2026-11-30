// @vitest-environment jsdom
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { menuFixture } from '@/components/__fixtures__/domain';

import { TopicStrip } from './TopicStrip';

let pathname = '/';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));

const entry = menuFixture[0];
const topics = entry?.kind === 'topics' ? entry.topics : [];

describe('TopicStrip (REQ-NAV-002, 2026-11-30 feedback)', () => {
	it('opens a topic panel on click with sub-topics, tools and latest articles; Escape closes it', () => {
		render(<TopicStrip topics={topics} />);
		const pajak = screen.getByRole('button', { name: 'Pajak' });
		expect(pajak).toHaveAttribute('aria-expanded', 'false');

		pajak.focus();
		fireEvent.click(pajak);
		expect(pajak).toHaveAttribute('aria-expanded', 'true');
		expect(screen.getByRole('link', { name: 'PPh' })).toHaveAttribute(
			'href',
			'/kategori/pajak/pph',
		);
		expect(screen.getByRole('link', { name: 'Kalkulator Cicilan Kredit' })).toBeInTheDocument();
		expect(screen.getByText('Terbaru di Pajak')).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Semua Pajak' })).toHaveAttribute(
			'href',
			'/kategori/pajak',
		);

		fireEvent.keyDown(document, { key: 'Escape' });
		expect(pajak).toHaveAttribute('aria-expanded', 'false');
		expect(document.activeElement).toBe(pajak);
	});

	it('keeps one panel open at a time and hides empty columns', () => {
		render(<TopicStrip topics={topics} />);
		const pajak = screen.getByRole('button', { name: 'Pajak' });
		const investasi = screen.getByRole('button', { name: 'Investasi' });
		fireEvent.click(pajak);
		fireEvent.click(investasi);
		expect(pajak).toHaveAttribute('aria-expanded', 'false');
		expect(investasi).toHaveAttribute('aria-expanded', 'true');
		// Investasi has no sub-topics or tools in the fixture: only its articles.
		expect(screen.queryByText('Subtopik')).toBeNull();
		expect(screen.queryByText('Alat')).toBeNull();
		expect(screen.getByRole('link', { name: 'Artikel Investasi' })).toBeInTheDocument();
	});

	it('closes on an outside pointer down and on navigation; hover does not open', async () => {
		const { rerender } = render(<TopicStrip topics={topics} />);
		const pajak = screen.getByRole('button', { name: 'Pajak' });
		fireEvent.mouseEnter(pajak);
		expect(pajak).toHaveAttribute('aria-expanded', 'false');

		fireEvent.click(pajak);
		// Radix arms its outside-click listener one tick after opening.
		await act(() => new Promise((resolve) => setTimeout(resolve, 0)));
		fireEvent.pointerDown(document.body);
		expect(pajak).toHaveAttribute('aria-expanded', 'false');

		fireEvent.click(pajak);
		act(() => {
			pathname = '/kategori/pajak';
		});
		rerender(<TopicStrip topics={topics} />);
		expect(pajak).toHaveAttribute('aria-expanded', 'false');
		pathname = '/';
	});
});
