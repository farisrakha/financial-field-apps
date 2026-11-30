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
} from '@/components/ui/navigation-menu';
import { analytics } from '@/lib/analytics/events';
import { routes } from '@/lib/routes';
import type { MenuLink, MenuTopic } from '@/types';

export type TopicStripProps = {
	topics: MenuTopic[];
};

/** Nothing opens on hover (REQ-NAV-002): cancel Radix's pointer handlers. */
const noHover = {
	onPointerMove: (event: PointerEvent) => event.preventDefault(),
	onPointerLeave: (event: PointerEvent) => event.preventDefault(),
};

const TAB =
	'flex h-11 items-center px-2 lg:px-3 text-[length:var(--text-ui)] whitespace-nowrap text-ink/80 hover:text-ff-blue data-[current=true]:font-semibold data-[current=true]:text-ff-blue data-[current=true]:shadow-[inset_0_-3px_0_var(--color-ff-blue)]';

function Column({ title, links }: { title: string; links: MenuLink[] }) {
	return (
		<div>
			<p className="type-label text-ink/60 mb-[var(--space-1)]">{title}</p>
			<ul className="grid list-none gap-1 p-0">
				{links.map((link) => (
					<li key={link.href}>
						<NavigationMenuLink
							asChild
							className="hover:text-ff-blue inline p-0 hover:bg-transparent focus:bg-transparent"
						>
							<Link href={link.href}>{link.label}</Link>
						</NavigationMenuLink>
					</li>
				))}
			</ul>
		</div>
	);
}

/**
 * The header's second row (2026-11-30 feedback; Kompas Money's two rows,
 * NerdWallet's topic panels). From 768 px each topic is a button opening a
 * full-width panel: its sub-topics, its tools and its latest articles. Click,
 * Enter or Space open it; Esc, an outside click, another topic or a route
 * change close it. Below 768 px the row is plain links that swipe ("rolling
 * menu", draft01); sub-topics live in the Menu sheet. No scroll arrows: the
 * 8 topics fit from 768 px.
 *
 * The panel is anchored to the nearest positioned ancestor outside the
 * scrolling list (SiteHeader's tier-2 band), so the scroller does not clip it.
 */
export function TopicStrip({ topics }: TopicStripProps) {
	const pathname = usePathname();
	// Open state is tied to the path it was opened on, so navigation closes it (W7).
	const [open, setOpen] = useState<{ value: string; path: string } | null>(null);
	const value = open && open.path === pathname ? open.value : '';

	if (topics.length === 0) {
		return null;
	}

	function onValueChange(next: string) {
		if (next) {
			analytics.navOpen('desktop_panel');
		}
		setOpen(next ? { value: next, path: pathname } : null);
	}

	return (
		<NavigationMenu
			aria-label="Topik berita"
			viewport={false}
			value={value}
			onValueChange={onValueChange}
			// Radix wraps the list in a relative div: unset it so the panel spans the header.
			className="static max-w-none [&>div]:!static [&>div]:min-w-0 [&>div]:flex-1"
		>
			<NavigationMenuList className="snap-x [scrollbar-width:none] justify-start gap-0 overflow-x-auto lg:gap-1 [&::-webkit-scrollbar]:hidden">
				{topics.map((topic) => {
					const href = routes.category(topic);
					const current = pathname === href || pathname.startsWith(`${href}/`);
					const subtopics = topic.children.map((child) => ({
						label: child.name,
						href: routes.category(child),
					}));
					return (
						<NavigationMenuItem
							key={topic.id}
							value={topic.slug}
							className="static shrink-0 snap-start"
						>
							<Link
								href={href}
								data-current={current}
								className={`${TAB} no-underline md:hidden`}
							>
								{topic.name}
							</Link>
							<NavigationMenuTrigger
								data-current={current}
								className={`${TAB} data-[state=open]:bg-accent hidden h-11 bg-transparent font-normal hover:bg-transparent focus:bg-transparent md:inline-flex`}
								{...noHover}
							>
								{topic.name}
							</NavigationMenuTrigger>
							<NavigationMenuContent
								{...noHover}
								className="border-ff-blue bg-paper border-border inset-x-0 z-[var(--z-panel)] border-t-[length:var(--stroke-frame)] border-b p-[var(--space-3)] group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:mt-0 md:w-auto"
							>
								<div className="mx-auto grid max-w-[var(--content-max)] gap-[var(--space-3)] px-[var(--page-px)]">
									<div className="grid grid-cols-3 gap-x-[var(--space-4)] gap-y-[var(--space-3)]">
										{subtopics.length > 0 ? (
											<Column title="Subtopik" links={subtopics} />
										) : null}
										{topic.tools.length > 0 ? (
											<Column title="Alat" links={topic.tools} />
										) : null}
										{topic.latest.length > 0 ? (
											<Column
												title={`Terbaru di ${topic.name}`}
												links={topic.latest}
											/>
										) : null}
									</div>
									<NavigationMenuLink
										asChild
										className="border-border text-ff-blue flex-row items-center gap-1 border-t px-0 pt-[var(--space-2)] pb-0 font-semibold hover:bg-transparent focus:bg-transparent"
									>
										<Link href={href}>
											Semua {topic.name}
											<ArrowRight aria-hidden="true" className="size-4" />
										</Link>
									</NavigationMenuLink>
								</div>
							</NavigationMenuContent>
						</NavigationMenuItem>
					);
				})}
			</NavigationMenuList>
		</NavigationMenu>
	);
}
