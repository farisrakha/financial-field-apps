import type { MainMenuEntry } from '@/types';

import { Container } from '../Container/Container';
import { MainNav } from '../MainNav/MainNav';
import { MobileNav } from '../MobileNav/MobileNav';
import { TopicStrip } from '../TopicStrip/TopicStrip';
import { Wordmark } from '../Wordmark/Wordmark';

export type SiteHeaderProps = {
	/** The menu from Site Navigation (ADR-0022): Berita, Edukasi, … Suara. */
	menu: MainMenuEntry[];
	tagline: string;
};

/**
 * Two tiers (2026-11-30 feedback, like Kompas Money): brand + tagline with the
 * page links right next to it on the first row (the Menu sheet below 1280 px),
 * Berita's topics with their panels on the second. No search at any width
 * (client request, 2026-11-18/19); /cari stays.
 */
export function SiteHeader({ menu, tagline }: SiteHeaderProps) {
	const topics = menu.find((entry) => entry.kind === 'topics')?.topics ?? [];
	return (
		<header className="border-ff-blue bg-paper sticky top-0 z-[var(--z-header)] border-b-[length:var(--stroke-frame)]">
			<Container className="relative flex min-h-[var(--header-h)] items-center gap-[var(--space-3)]">
				<div className="flex min-w-0 flex-col gap-0.5">
					<Wordmark />
					<p className="text-ink/70 hidden text-[length:var(--text-meta)] sm:block">
						{tagline}
					</p>
				</div>
				<div className="ml-[var(--space-4)] hidden xl:block">
					<MainNav entries={menu} />
				</div>
				<div className="ml-auto xl:hidden">
					<MobileNav entries={menu} />
				</div>
			</Container>
			{/* Positioned: the topic panels span this band's width (TopicStrip). */}
			<div className="border-border relative border-t">
				<Container>
					<TopicStrip topics={topics} />
				</Container>
			</div>
		</header>
	);
}
