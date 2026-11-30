'use client';

import { ChevronDown, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet';
import { analytics } from '@/lib/analytics/events';
import { routes } from '@/lib/routes';
import type { MainMenuEntry } from '@/types';

export type MobileNavProps = {
	entries: MainMenuEntry[];
};

const ROW =
	'flex min-h-12 w-full cursor-pointer list-none items-center justify-between gap-2 border-b border-border px-[var(--space-3)] text-[length:var(--text-h3)] font-semibold [&::-webkit-details-marker]:hidden';
const HIGHLIGHT = 'bg-ff-blue text-paper';
const SUB = 'grid list-none gap-1 p-0 pl-[var(--space-2)]';
const CHEVRON = (
	<ChevronDown aria-hidden="true" className="size-5 transition-transform group-open:rotate-180" />
);

/**
 * Below 1280 px (REQ-NAV-004, ADR-0022): shadcn's Sheet (a Radix dialog: focus
 * trap, Esc, inert background). The first-row links, then Berita's topics as
 * an exclusive accordion of native <details> (2026-11-30 feedback).
 * No search field (client request, 2026-11-19); /cari stays.
 */
export function MobileNav({ entries }: MobileNavProps) {
	const pathname = usePathname();
	// Tied to the path it was opened on, so navigation closes it (W7).
	const [openOn, setOpenOn] = useState<string | null>(null);
	const open = openOn === pathname;
	const topics = entries.find((entry) => entry.kind === 'topics')?.topics ?? [];

	function onOpenChange(next: boolean) {
		if (next) {
			analytics.navOpen('mobile_sheet');
		}
		setOpenOn(next ? pathname : null);
	}

	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetTrigger asChild>
				<Button variant="outline" className="border-ink h-11 gap-2 px-3 font-semibold">
					<Menu aria-hidden="true" className="size-5" />
					Menu
				</Button>
			</SheetTrigger>
			<SheetContent
				side="right"
				showCloseButton={false}
				className="border-ff-blue z-[var(--z-sheet)] w-[min(24rem,100vw)] gap-0 border-l-[length:var(--stroke-frame)] p-0"
			>
				<div className="border-border flex items-center justify-between border-b px-[var(--space-3)] py-[var(--space-2)]">
					<SheetTitle className="type-label">Menu</SheetTitle>
					<SheetDescription className="visually-hidden">
						Navigasi utama Financial Field Indonesia
					</SheetDescription>
					<SheetClose asChild>
						<Button variant="ghost" size="icon" aria-label="Tutup menu">
							<X aria-hidden="true" className="size-5" />
						</Button>
					</SheetClose>
				</div>
				<nav aria-label="Menu utama" className="overflow-y-auto">
					<ul className="list-none p-0">
						{entries.map((entry) => (
							<li key={entry.label}>
								<Link
									href={entry.href}
									className={`${ROW} no-underline ${entry.highlighted ? HIGHLIGHT : ''}`}
								>
									{entry.label}
								</Link>
							</li>
						))}
					</ul>
					{topics.length > 0 ? (
						<>
							<p className="type-label text-ink/60 px-[var(--space-3)] pt-[var(--space-3)] pb-[var(--space-1)]">
								Topik
							</p>
							<ul className="list-none p-0">
								{topics.map((topic) => (
									<li key={topic.id}>
										{topic.children.length > 0 ? (
											<details name="ffid-topik" className="group">
												<summary className={ROW}>
													{topic.name}
													{CHEVRON}
												</summary>
												<ul
													className={`${SUB} bg-accent px-[var(--space-3)] py-[var(--space-2)]`}
												>
													<li>
														<Link href={routes.category(topic)}>
															Semua {topic.name}
														</Link>
													</li>
													{topic.children.map((child) => (
														<li key={child.id}>
															<Link href={routes.category(child)}>
																{child.name}
															</Link>
														</li>
													))}
												</ul>
											</details>
										) : (
											<Link
												href={routes.category(topic)}
												className={`${ROW} no-underline`}
											>
												{topic.name}
											</Link>
										)}
									</li>
								))}
							</ul>
						</>
					) : null}
				</nav>
			</SheetContent>
		</Sheet>
	);
}
