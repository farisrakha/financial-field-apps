import type { Metadata } from 'next';

import { LoanFinder } from '@/components/LoanFinder/LoanFinder';
import { NewsletterSignup } from '@/components/NewsletterSignup/NewsletterSignup';
import { PrSpot } from '@/components/PrSpot/PrSpot';
import { getLatestArticles, getPrArticles } from '@/lib/content/articles';
import { getComparisonSection, getProductsInSection } from '@/lib/content/comparison';
import { getSiteNavigation } from '@/lib/content/navigation';
import { trustPagesEnabled } from '@/lib/content/pages';
import { getSiteSettings } from '@/lib/content/site';
import { features } from '@/lib/features';
import { routes } from '@/lib/routes';
import { BRAND, buildMetadata, composeDescription } from '@/lib/seo/metadata';

import { HomeView } from '@/features/home/HomeView';
import { selectHomeStories } from '@/features/home/select';

/** Safety-net window. Keep in sync with REVALIDATE.home (revalidate.test.ts). */
export const revalidate = 60;

/** The comparison section the home finder opens (the owner's widget, ADR-0022). */
const FINDER_SECTION = 'kredit-mobil';

export async function generateMetadata(): Promise<Metadata> {
	const settings = await getSiteSettings();
	return buildMetadata({
		title: `${BRAND}: ${settings.tagline}`,
		description: composeDescription(
			settings.description,
			'Artikel dan panduan keuangan pribadi: pajak, investasi, asuransi, pinjaman, dan pengelolaan uang sehari-hari.',
		),
		path: routes.home(),
	});
}

export default async function Home() {
	const [navigation, latest, settings, finder, pr, products] = await Promise.all([
		getSiteNavigation(),
		getLatestArticles(1, 20),
		getSiteSettings(),
		getComparisonSection(FINDER_SECTION),
		features.ads ? getPrArticles(1) : Promise.resolve(null),
		getProductsInSection(FINDER_SECTION),
	]);

	// Each widget shows only when its flag (and, for the finder, its section) is on.
	const railLead = finder ? (
		<LoanFinder
			sectionSlug={finder.slug}
			href={routes.comparisonSection(finder.slug)}
			products={products.map(({ minIncome, loan }) => ({ minIncome, loan }))}
		/>
	) : null;
	const rail = [
		features.ads ? <PrSpot key="pr" article={pr?.items[0] ?? null} /> : null,
		features.newsletter ? <NewsletterSignup key="newsletter" /> : null,
	].filter(Boolean);

	return (
		<HomeView
			heading={`${BRAND}: ${settings.tagline}`}
			stories={selectHomeStories(navigation.featuredArticles, latest.items)}
			railLead={railLead}
			rail={rail}
			banner={features.ads}
			trustPages={trustPagesEnabled()}
		/>
	);
}
