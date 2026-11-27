import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { AdSlot } from '@/components/AdSlot/AdSlot';
import { ArticleCard } from '@/components/ArticleCard/ArticleCard';
import { Container } from '@/components/Container/Container';
import { DateTime } from '@/components/DateTime/DateTime';
import { EmptyState } from '@/components/EmptyState/EmptyState';
import { SectionHeader } from '@/components/SectionHeader/SectionHeader';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { routes } from '@/lib/routes';
import type { ArticleSummary } from '@/types';

import type { HomeStories } from './select';

export type HomeViewProps = {
	heading: string;
	stories: HomeStories;
	/**
	 * The rail's sticky lead (the loan finder). It gets its own lane that fills the
	 * rail's spare height, so while it sticks it never covers the widgets below.
	 */
	railLead?: ReactNode;
	/** The rest of the rail (ADR-0022): PR spot, newsletter, each gated by its flag. */
	rail: ReactNode[];
	/** FEATURE_ADS: the sponsor strip above the hero (ADR-0024). */
	banner?: boolean;
	/** Trust pages exist (CMS-13): the affiliate note and trust strip link to them. */
	trustPages?: boolean;
};

const TRUST_POINTS = [
	'Metodologi transparan',
	'Diperbarui mingguan',
	'Tanpa biaya tersembunyi',
	'Independen',
];

function MaybeLink({ href, on, children }: { href: string; on: boolean; children: ReactNode }) {
	return on ? (
		<Link href={href} className="text-primary font-semibold underline">
			{children}
		</Link>
	) : (
		<>{children}</>
	);
}

/** Dark full-width hero (draft02, image6): text on the image, editor's picks beside it. */
function Hero({ lead, picks }: { lead: ArticleSummary; picks: ArticleSummary[] }) {
	return (
		<section
			aria-labelledby="sorotan"
			className="bg-ff-navy text-paper relative isolate grid gap-[var(--space-4)] overflow-hidden p-[var(--space-3)] sm:p-[var(--space-4)] lg:min-h-[28rem] lg:grid-cols-[var(--split-golden)] lg:items-end lg:p-[var(--space-5)]"
		>
			{lead.featuredImage ? (
				<Image
					src={lead.featuredImage.url}
					alt=""
					fill
					sizes="(min-width: 1232px) 77rem, 100vw"
					loading="eager"
					fetchPriority="high"
					className="-z-20 object-cover"
				/>
			) : null}
			<div
				aria-hidden="true"
				className="from-ink via-ink/75 to-ink/25 lg:via-ink/70 absolute inset-0 -z-10 bg-gradient-to-t lg:bg-gradient-to-r"
			/>

			<div className="relative flex min-h-[22rem] flex-col justify-end gap-[var(--space-2)] lg:min-h-0">
				<p className="text-paper/85 flex flex-wrap items-center gap-[var(--space-2)] text-[length:var(--text-meta)]">
					{lead.primaryCategory ? (
						<Badge className="type-kicker bg-ff-blue text-paper px-2 py-1">
							{lead.primaryCategory.name}
						</Badge>
					) : null}
					<DateTime iso={lead.publishedAt} />
				</p>
				<h2
					id="sorotan"
					className="text-paper max-w-[20ch] text-[length:var(--text-display)] leading-[1.05]"
				>
					<Link
						href={routes.article(lead.slug)}
						className="focus-visible:outline-ff-cyan no-underline after:absolute after:inset-0 hover:underline"
						data-track="select_content"
						data-content-type="home_lead"
						data-item-id={lead.slug}
					>
						{lead.title}
					</Link>
				</h2>
				{lead.leadText ? (
					<p className="text-paper/85 line-clamp-3 max-w-[60ch] text-[length:var(--text-body)]">
						{lead.leadText}
					</p>
				) : null}
				<p className="text-paper/85 flex items-center gap-[var(--space-2)] text-[length:var(--text-meta)]">
					{lead.author ? <span>Oleh {lead.author.fullName}</span> : null}
					<span
						aria-hidden="true"
						className="text-paper inline-flex items-center gap-1 font-semibold"
					>
						Baca cerita <ArrowUpRight className="size-4" />
					</span>
				</p>
			</div>

			{picks.length > 0 ? (
				<ul className="relative z-10 grid gap-[var(--space-2)] self-end">
					{picks.map((article) => (
						<li key={article.id}>
							<Card className="bg-paper/95 text-ink relative flex-row items-center gap-[var(--space-2)] border-0 p-[var(--space-2)] py-[var(--space-2)]">
								{article.featuredImage ? (
									<Image
										src={article.featuredImage.url}
										alt=""
										width={88}
										height={66}
										sizes="88px"
										className="aspect-[4/3] w-[5.5rem] shrink-0 object-cover"
									/>
								) : null}
								<div className="min-w-0 flex-1">
									<p className="type-label text-ink/60">Pilihan redaksi</p>
									<h3 className="mt-1 text-[length:var(--text-ui)] leading-snug">
										<Link
											href={routes.article(article.slug)}
											className="no-underline after:absolute after:inset-0 hover:underline"
											data-track="select_content"
											data-content-type="home_featured"
											data-item-id={article.slug}
										>
											{article.title}
										</Link>
									</h3>
								</div>
								<ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
							</Card>
						</li>
					))}
				</ul>
			) : null}
		</section>
	);
}

/**
 * Home (draft02, 2026-11-23): affiliate note, sponsor strip, dark hero with
 * picks, then Terbaru and Populer beside the rail, then the trust strip.
 */
export function HomeView({
	heading,
	stories,
	railLead = null,
	rail,
	banner = false,
	trustPages = false,
}: HomeViewProps) {
	const { lead, picks, river, popular } = stories;

	return (
		<Container className="grid gap-[var(--space-4)] pt-[var(--space-3)] pb-[var(--space-5)] [--card-border:0] [--card-rule:0] [--card-shadow-hover:0_0_16px_0_rgb(0_0_0/0.18)] [--card-shadow:var(--shadow-card)]">
			<h1 className="visually-hidden">{heading}</h1>

			<p className="type-meta border-border border-b pb-[var(--space-2)]">
				Financial Field Indonesia dapat menerima komisi dari mitra. Komisi tidak memengaruhi
				urutan atau penilaian produk.{' '}
				<MaybeLink href={routes.about('pengungkapan-afiliasi')} on={trustPages}>
					Pengungkapan afiliasi
				</MaybeLink>
			</p>

			{banner ? (
				<div className="flex justify-center">
					<AdSlot
						size="320x100"
						wideSize="728x90"
						wideFrom={768}
						placement="home-banner"
					/>
				</div>
			) : null}

			{lead ? (
				<Hero lead={lead} picks={picks} />
			) : (
				<EmptyState
					title="Belum ada artikel yang terbit."
					links={[{ label: 'Tentang Financial Field Indonesia', href: routes.about() }]}
				/>
			)}

			<div className="grid items-start gap-[var(--space-5)] lg:grid-cols-[var(--split-golden)]">
				<div className="grid min-w-0 gap-[var(--space-5)]">
					{river.length > 0 ? (
						<section aria-labelledby="terbaru">
							<SectionHeader
								id="terbaru"
								title="Artikel terbaru"
								href={routes.latest()}
							/>
							<ul className="grid list-none gap-[var(--space-3)] p-0 sm:grid-cols-2 xl:grid-cols-3">
								{river.map((article) => (
									<li key={article.id} className="min-w-0">
										<ArticleCard article={article} trackAs="home_latest" />
									</li>
								))}
							</ul>
						</section>
					) : null}

					{popular.length > 0 ? (
						<section aria-labelledby="populer">
							<SectionHeader id="populer" title="Populer minggu ini" />
							<ol className="grid list-none gap-[var(--space-2)] p-0">
								{popular.map((article) => (
									<li key={article.id} className="min-w-0">
										<ArticleCard
											article={article}
											variant="compact"
											trackAs="home_popular"
										/>
									</li>
								))}
							</ol>
						</section>
					) : null}
				</div>

				{railLead || rail.length > 0 ? (
					<aside
						className="flex min-w-0 flex-col gap-[var(--space-3)] lg:self-stretch"
						aria-label="Bandingkan, sponsor, dan newsletter"
					>
						{railLead ? (
							<div className="[@media(min-width:1024px)_and_(min-height:760px)]:flex-1">
								{railLead}
							</div>
						) : null}
						{rail}
					</aside>
				) : null}
			</div>

			<section aria-labelledby="kepercayaan">
				<Card className="shadow-card gap-[var(--space-3)] border-0 px-[var(--space-3)] py-[var(--space-3)] sm:px-[var(--space-4)]">
					<div className="flex flex-wrap items-baseline justify-between gap-[var(--space-2)]">
						<h2 id="kepercayaan" className="type-label">
							Mengapa Financial Field
						</h2>
						<MaybeLink href={routes.about('metodologi-perbandingan')} on={trustPages}>
							<span className="inline-flex items-center gap-1 text-[length:var(--text-meta)]">
								Metodologi perbandingan{' '}
								<ArrowRight aria-hidden="true" className="size-4" />
							</span>
						</MaybeLink>
					</div>
					<ul className="grid list-none gap-[var(--space-2)] p-0 sm:grid-cols-2 lg:grid-cols-4">
						{TRUST_POINTS.map((point) => (
							<li
								key={point}
								className="flex items-center gap-[var(--space-1)] font-semibold"
							>
								<ShieldCheck
									aria-hidden="true"
									className="text-ff-blue size-5 shrink-0"
								/>
								{point}
							</li>
						))}
					</ul>
				</Card>
			</section>
		</Container>
	);
}
