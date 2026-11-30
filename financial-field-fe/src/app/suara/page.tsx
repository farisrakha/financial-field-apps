import type { Metadata } from 'next';
import Link from 'next/link';

import { Container } from '@/components/Container/Container';
import { routes } from '@/lib/routes';

export const metadata: Metadata = {
	title: 'Suara',
	robots: { index: false, follow: true },
};

/** ponytail: placeholder for the Suara menu entry (2026-11-30); build the page once its content is decided. */
export default function VoicePage() {
	return (
		<Container>
			<div className="grid max-w-[38rem] gap-[var(--space-3)] py-[var(--space-5)]">
				<p className="type-label">Suara</p>
				<h1 className="m-0 text-[length:var(--text-h1)]">Segera hadir</h1>
				<p className="m-0">
					Halaman ini sedang kami siapkan. Sementara itu, baca{' '}
					<Link href={routes.latest()}>berita terbaru</Link>.
				</p>
			</div>
		</Container>
	);
}
