'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';

import { Button } from '@/components/ui/button';
import { routes } from '@/lib/routes';
import type { CategoryNode } from '@/types';

export type TopicStripProps = {
	topics: CategoryNode[];
};

/**
 * The header's second row (draft02: two tiers like goodnewsfromindonesia.id):
 * every news topic in one line. Swipe on phones ("rolling menu", draft01);
 * arrows from 768 px.
 */
export function TopicStrip({ topics }: TopicStripProps) {
	const pathname = usePathname();
	const rowRef = useRef<HTMLUListElement>(null);

	if (topics.length === 0) {
		return null;
	}

	const scroll = (direction: 1 | -1) => {
		const row = rowRef.current;
		row?.scrollBy({ left: direction * row.clientWidth * 0.7, behavior: 'smooth' });
	};

	const arrow = (direction: 1 | -1) => (
		<Button
			type="button"
			variant="ghost"
			size="icon"
			className="hidden size-9 shrink-0 md:inline-flex"
			aria-label={direction === 1 ? 'Topik berikutnya' : 'Topik sebelumnya'}
			onClick={() => scroll(direction)}
		>
			{direction === 1 ? (
				<ChevronRight aria-hidden="true" className="size-5" />
			) : (
				<ChevronLeft aria-hidden="true" className="size-5" />
			)}
		</Button>
	);

	return (
		<nav aria-label="Topik berita" className="flex items-center gap-1">
			{arrow(-1)}
			<ul
				ref={rowRef}
				className="flex min-w-0 flex-1 snap-x [scrollbar-width:none] list-none gap-1 overflow-x-auto p-0 [&::-webkit-scrollbar]:hidden"
			>
				{topics.map((topic) => {
					const href = routes.category(topic);
					const current = pathname === href || pathname.startsWith(`${href}/`);
					return (
						<li key={topic.id} className="shrink-0 snap-start">
							<Link
								href={href}
								aria-current={current ? 'page' : undefined}
								className="text-ink/80 hover:text-ff-blue aria-[current=page]:text-ff-blue flex h-11 items-center px-3 text-[length:var(--text-ui)] whitespace-nowrap no-underline aria-[current=page]:font-semibold aria-[current=page]:shadow-[inset_0_-3px_0_var(--color-ff-blue)]"
							>
								{topic.name}
							</Link>
						</li>
					);
				})}
			</ul>
			{arrow(1)}
		</nav>
	);
}
