'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import type { MainMenuEntry } from '@/types';

export type MainNavProps = {
	entries: MainMenuEntry[];
};

/**
 * The header's first row (≥ 1280 px, ADR-0022, 2026-11-30 feedback): every
 * entry is a link to its own page, next to the wordmark. The topics open from
 * the second row (TopicStrip). Bandingkan is the filled button.
 */
export function MainNav({ entries }: MainNavProps) {
	const pathname = usePathname();
	return (
		<nav aria-label="Utama">
			<ul className="flex list-none items-center gap-0 p-0">
				{entries.map((entry) => {
					const current =
						pathname === entry.href || pathname.startsWith(`${entry.href}/`);
					return (
						<li key={entry.label}>
							<Link
								href={entry.href}
								aria-current={current ? 'page' : undefined}
								className={`flex h-10 items-center px-3 text-[length:var(--text-ui)] font-semibold no-underline transition-colors ${
									entry.highlighted
										? 'bg-ff-blue text-paper hover:bg-ff-blue/90'
										: 'text-ink hover:bg-accent aria-[current=page]:text-ff-blue aria-[current=page]:shadow-[inset_0_-3px_0_var(--color-ff-blue)]'
								}`}
							>
								{entry.label}
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
