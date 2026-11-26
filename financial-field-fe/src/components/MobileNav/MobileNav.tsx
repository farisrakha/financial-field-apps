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
 * trap, Esc, inert background). The same entries as the desktop menu, as an
 * exclusive accordion of native <details>; Berita's topics nest inside it.
 * No search field (client request, 2026-11-19); /cari stays.
 */
export function MobileNav({ entries }: MobileNavProps) {
	const pathname = usePathname();
	// Tied to the path it was opened on, so navigation closes it (W7).
	const [openOn, setOpenOn] = useState<string | null>(null);
	const open = openOn === pathname;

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
								{entry.kind === 'link' ? (
									<Link
										href={entry.href}
										className={`${ROW} no-underline ${entry.highlighted ? HIGHLIGHT : ''}`}
									>
										{entry.label}
									</Link>
								) : (
									<details name="ffid-menu" className="group">
										<summary
											className={`${ROW} ${entry.highlighted ? HIGHLIGHT : ''}`}
										>
											{entry.label}
											{CHEVRON}
										</summary>
										<div className="bg-accent grid gap-[var(--space-2)] px-[var(--space-3)] py-[var(--space-2)]">
											{entry.kind === 'topics' ? (
												<>
													<ul className="list-none p-0">
														{entry.topics.map((topic) => (
															<li key={topic.id}>
																{topic.children.length > 0 ? (
																	<details
																		name="ffid-topik"
																		className="group/topic"
																	>
																		<summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
																			{topic.name}
																			<ChevronDown
																				aria-hidden="true"
																				className="size-4 transition-transform group-open/topic:rotate-180"
																			/>
																		</summary>
																		<ul
																			className={`${SUB} pb-[var(--space-2)]`}
																		>
																			<li>
																				<Link
																					href={routes.category(
																						topic,
																					)}
																				>
																					Semua{' '}
																					{topic.name}
																				</Link>
																			</li>
																			{topic.children.map(
																				(child) => (
																					<li
																						key={
																							child.id
																						}
																					>
																						<Link
																							href={routes.category(
																								child,
																							)}
																						>
																							{
																								child.name
																							}
																						</Link>
																					</li>
																				),
																			)}
																		</ul>
																	</details>
																) : (
																	<Link
																		href={routes.category(
																			topic,
																		)}
																		className="flex min-h-11 items-center font-semibold no-underline"
																	>
																		{topic.name}
																	</Link>
																)}
															</li>
														))}
													</ul>
													<ul className="border-border grid list-none gap-1 border-t p-0 pt-[var(--space-2)]">
														{entry.views.map((view) => (
															<li key={view.href}>
																<Link href={view.href}>
																	{view.label}
																</Link>
															</li>
														))}
													</ul>
												</>
											) : (
												<>
													{entry.groups.map((group, index) => (
														<div key={group.heading?.href ?? index}>
															{group.heading ? (
																<Link
																	href={group.heading.href}
																	className="font-semibold"
																>
																	{group.heading.label}
																</Link>
															) : null}
															<ul className={`${SUB} mt-1`}>
																{group.links.map((link) => (
																	<li key={link.href}>
																		<Link href={link.href}>
																			{link.label}
																		</Link>
																	</li>
																))}
															</ul>
														</div>
													))}
													{entry.footer ? (
														<Link
															href={entry.footer.href}
															className="text-ff-blue font-semibold"
														>
															{entry.footer.label}
														</Link>
													) : null}
												</>
											)}
										</div>
									</details>
								)}
							</li>
						))}
					</ul>
				</nav>
			</SheetContent>
		</Sheet>
	);
}
