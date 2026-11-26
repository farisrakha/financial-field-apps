'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type PointerEvent } from 'react';

import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
	navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { analytics } from '@/lib/analytics/events';
import { routes } from '@/lib/routes';
import type { MainMenuEntry, MenuLink } from '@/types';

export type MainNavProps = {
	entries: MainMenuEntry[];
};

/** Nothing opens on hover (REQ-NAV-002): cancel Radix's pointer handlers. */
const noHover = {
	onPointerMove: (event: PointerEvent) => event.preventDefault(),
	onPointerLeave: (event: PointerEvent) => event.preventDefault(),
};

const ENTRY =
	'h-10 px-3 text-[length:var(--text-ui)] font-semibold text-ink hover:bg-accent data-[state=open]:bg-accent';
const HIGHLIGHT =
	'bg-ff-blue text-paper hover:bg-ff-blue hover:text-paper focus:bg-ff-blue focus:text-paper data-[state=open]:bg-ff-blue data-[state=open]:text-paper';
const PANEL = 'border-t-[length:var(--stroke-frame)] border-ff-blue bg-paper p-[var(--space-3)]';

function PanelLink({ link, className }: { link: MenuLink; className?: string }) {
	return (
		<NavigationMenuLink
			asChild
			className={`hover:text-ff-blue inline p-0 hover:bg-transparent focus:bg-transparent ${className ?? ''}`}
		>
			<Link href={link.href}>{link.label}</Link>
		</NavigationMenuLink>
	);
}

/**
 * The desktop menu (≥ 1280 px, REQ-NAV-001…003, ADR-0022) on shadcn's
 * NavigationMenu. Click, Enter or Space open an entry; Esc, an outside click,
 * another entry or a route change close it, and Esc returns focus. Berita
 * opens the full-width topic panel; the rest open a dropdown under their button.
 */
export function MainNav({ entries }: MainNavProps) {
	const pathname = usePathname();
	// Open state is tied to the path it was opened on, so navigation closes it (W7).
	const [open, setOpen] = useState<{ value: string; path: string } | null>(null);
	const value = open && open.path === pathname ? open.value : '';

	function onValueChange(next: string) {
		if (next) {
			analytics.navOpen('desktop_panel');
		}
		setOpen(next ? { value: next, path: pathname } : null);
	}

	return (
		<NavigationMenu
			aria-label="Utama"
			viewport={false}
			value={value}
			onValueChange={onValueChange}
			className="static max-w-none justify-start"
		>
			<NavigationMenuList className="flex-wrap justify-start gap-0">
				{entries.map((entry, index) => {
					const highlight = entry.highlighted ? HIGHLIGHT : '';
					if (entry.kind === 'link') {
						return (
							<NavigationMenuItem key={entry.label}>
								<NavigationMenuLink
									asChild
									className={`${navigationMenuTriggerStyle()} ${ENTRY} ${highlight}`}
								>
									<Link
										href={entry.href}
										aria-current={pathname === entry.href ? 'page' : undefined}
									>
										{entry.label}
									</Link>
								</NavigationMenuLink>
							</NavigationMenuItem>
						);
					}
					const isTopics = entry.kind === 'topics';
					const alignEnd = index >= entries.length - 2;
					return (
						<NavigationMenuItem
							key={entry.label}
							value={entry.label}
							className={isTopics ? 'static' : undefined}
						>
							<NavigationMenuTrigger className={`${ENTRY} ${highlight}`} {...noHover}>
								{entry.label}
							</NavigationMenuTrigger>
							{entry.kind === 'topics' ? (
								<NavigationMenuContent
									{...noHover}
									// Radix wraps the list in a positioned div, so the full-width
									// panel is pinned under the header's first row instead.
									className={`${PANEL} border-border inset-x-0 z-[var(--z-panel)] border-b group-data-[viewport=false]/navigation-menu:top-[var(--header-h)] group-data-[viewport=false]/navigation-menu:mt-0 md:fixed md:w-auto`}
								>
									<div className="mx-auto max-w-[var(--content-max)] px-[var(--page-px)]">
										<ul className="grid list-none grid-cols-4 gap-x-[var(--space-4)] gap-y-[var(--space-3)] p-0">
											{entry.topics.map((topic) => (
												<li key={topic.id}>
													<PanelLink
														link={{
															label: topic.name,
															href: routes.category(topic),
														}}
														className="font-bold"
													/>
													{topic.children.length > 0 ? (
														<ul className="mt-1 grid list-none gap-0.5 p-0 text-[length:var(--text-meta)]">
															{topic.children.map((child) => (
																<li key={child.id}>
																	<PanelLink
																		link={{
																			label: child.name,
																			href: routes.category(
																				child,
																			),
																		}}
																		className="text-ink/80"
																	/>
																</li>
															))}
														</ul>
													) : null}
												</li>
											))}
										</ul>
										<ul className="border-border mt-[var(--space-3)] flex list-none gap-[var(--space-3)] border-t p-0 pt-[var(--space-2)] font-semibold">
											{entry.views.map((view) => (
												<li key={view.href}>
													<PanelLink link={view} />
												</li>
											))}
										</ul>
									</div>
								</NavigationMenuContent>
							) : (
								<NavigationMenuContent
									{...noHover}
									className={`${PANEL} z-[var(--z-panel)] min-w-64 ${alignEnd ? 'right-0 left-auto' : ''}`}
								>
									<div className="grid gap-[var(--space-2)]">
										{entry.groups.map((group, groupIndex) => (
											<div key={group.heading?.href ?? groupIndex}>
												{group.heading ? (
													<PanelLink
														link={group.heading}
														className="font-bold"
													/>
												) : null}
												<ul
													className={`grid list-none gap-1 p-0 ${group.heading ? 'mt-1 pl-[var(--space-2)]' : ''}`}
												>
													{group.links.map((link) => (
														<li key={link.href}>
															<PanelLink link={link} />
														</li>
													))}
												</ul>
											</div>
										))}
										{entry.footer ? (
											<NavigationMenuLink
												asChild
												className="border-border text-ff-blue mt-1 flex-row items-center gap-1 border-t px-0 pt-[var(--space-2)] pb-0 font-semibold hover:bg-transparent focus:bg-transparent"
											>
												<Link href={entry.footer.href}>
													{entry.footer.label}
													<ArrowRight
														aria-hidden="true"
														className="size-4"
													/>
												</Link>
											</NavigationMenuLink>
										) : null}
									</div>
								</NavigationMenuContent>
							)}
						</NavigationMenuItem>
					);
				})}
			</NavigationMenuList>
		</NavigationMenu>
	);
}
