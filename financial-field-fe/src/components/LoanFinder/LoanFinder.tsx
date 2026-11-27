'use client';

import { ArrowRight, Car, ChevronDown, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useId, useState, type FormEvent, type ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { saveAnswers } from '@/lib/comparison/answers';
import { evaluateProducts, type EvaluableProduct } from '@/lib/comparison/evaluate';
import { CAR_PRICES, DEFAULTS, rupiahOption, TENORS } from '@/lib/comparison/options';
import { surveyKindOf } from '@/lib/comparison/surveys';
import { formatRupiah } from '@/lib/format';

export type LoanFinderProps = {
	/** The comparison section it opens, e.g. `kredit-mobil`. */
	sectionSlug: string;
	/** Its URL, from routes.comparisonSection. */
	href: string;
	/**
	 * The section's products (only what the evaluation reads), for the live
	 * estimate. Ranked by the comparison page's own rules, so the number here is
	 * the first result there. Empty hides the estimate.
	 */
	products?: EvaluableProduct[];
};

const controlClass =
	'h-12 w-full appearance-none rounded-none border border-[color:var(--color-ink)] bg-white px-3 pr-10 text-base text-[color:var(--color-ink)] tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-ff-blue)] focus-visible:ring-offset-1';

function Field({ label, children }: { label: string; children: ReactNode }) {
	return (
		<label className="grid min-w-0 gap-1.5">
			<span className="text-sm font-bold">{label}</span>
			{children}
		</label>
	);
}

function SelectBox({
	value,
	onChange,
	options,
}: {
	value: number;
	onChange: (value: number) => void;
	options: { value: number; label: string }[];
}) {
	return (
		<span className="relative block">
			<select
				className={controlClass}
				value={value}
				onChange={(event) => onChange(Number(event.target.value))}
			>
				{options.map((option) => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))}
			</select>
			<ChevronDown
				aria-hidden="true"
				className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2"
			/>
		</span>
	);
}

/**
 * The home page's highlighted widget (ADR-0022, option A of 2026-11-27): a
 * sticky rail card with a navy header and a live instalment estimate. Car
 * price, down payment and tenor, then "Bandingkan Sekarang" opens the
 * section's comparison with those answers filled in. The answers go to
 * sessionStorage, never the URL (REQ-PRIV-005): the fields have no `name`, so
 * even without JavaScript the form only navigates to the section page.
 */
export function LoanFinder({ sectionSlug, href, products = [] }: LoanFinderProps) {
	const router = useRouter();
	const id = useId();
	const [price, setPrice] = useState(DEFAULTS.price);
	const [downPayment, setDownPayment] = useState(String(DEFAULTS.downPayment));
	const [tenor, setTenor] = useState(DEFAULTS.tenor);

	const percent = Math.min(90, Math.max(0, Number(downPayment) || 0));
	const best = evaluateProducts(products, surveyKindOf(sectionSlug), {
		price,
		downPayment: percent,
		tenor,
	}).fitting[0];
	const bestLoan = best?.product.loan;

	function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		saveAnswers(sectionSlug, { price, downPayment: percent, tenor });
		router.push(href);
	}

	return (
		// Sticky only on desktop tall enough for the whole card (~700 px), so the button is never
		// trapped off-screen. z-10: above the rail ads that scroll under it, below --z-header.
		<section
			aria-labelledby={`${id}-judul`}
			className="top-[calc(var(--header-h)+var(--nav-h)+1rem)] z-10 bg-white shadow-[var(--card-shadow,var(--shadow-card))] [@media(min-width:1024px)_and_(min-height:760px)]:sticky"
		>
			<div className="grid gap-1.5 bg-[color:var(--color-ff-navy)] px-5 py-4 text-white">
				<span className="inline-flex w-fit items-center gap-1 bg-white/15 px-2 py-0.5 text-xs font-bold tracking-wider uppercase">
					<Sparkles aria-hidden="true" className="size-3.5" /> Gratis · Tanpa daftar
				</span>
				<h2 id={`${id}-judul`} className="m-0 flex items-center gap-2 text-2xl font-bold">
					<Car aria-hidden="true" className="size-6" /> Cari Kredit Mobil Cocok
				</h2>
				<p className="m-0 text-sm text-white/80">
					{products.length > 0
						? `Lihat cicilan termurah dari ${products.length} penawaran dalam 10 detik.`
						: 'Bandingkan penawaran yang sesuai dengan kebutuhan Anda.'}
				</p>
			</div>
			<form action={href} onSubmit={onSubmit} className="grid gap-4 p-5">
				<div className="grid gap-3">
					<Field label="Harga Mobil">
						<SelectBox
							value={price}
							onChange={setPrice}
							options={CAR_PRICES.map(rupiahOption)}
						/>
					</Field>
					<Field label="Uang Muka (DP)">
						<span className="relative block">
							<input
								className={controlClass}
								type="number"
								inputMode="numeric"
								min={0}
								max={90}
								step={5}
								value={downPayment}
								onChange={(event) => setDownPayment(event.target.value)}
							/>
							<span
								aria-hidden="true"
								className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 font-semibold"
							>
								%
							</span>
						</span>
					</Field>
					<Field label="Tenor Kredit">
						<SelectBox
							value={tenor}
							onChange={setTenor}
							options={TENORS.map((months) => ({
								value: months,
								label: `${months} Bulan`,
							}))}
						/>
					</Field>
				</div>
				{products.length > 0 ? (
					<div
						aria-live="polite"
						className="grid gap-0.5 border-l-4 border-[color:var(--color-ff-blue)] bg-[color:var(--blue-06)] px-3 py-2"
					>
						{best?.installment != null && best.principal !== null && bestLoan ? (
							<>
								<span className="text-sm text-[color:var(--ink-82)]">
									Estimasi cicilan mulai
								</span>
								<span className="text-2xl leading-tight font-bold text-[color:var(--color-ff-blue)] tabular-nums">
									{formatRupiah(Math.round(best.installment))}
									<span className="text-base font-semibold"> /bulan</span>
								</span>
								<span className="text-xs text-[color:var(--ink-66)]">
									Pokok {formatRupiah(best.principal)} · bunga{' '}
									{String(bestLoan.rateMin).replace('.', ',')}%{' '}
									{bestLoan.rateType} per tahun. Angka perkiraan.
								</span>
							</>
						) : (
							<span className="text-sm text-[color:var(--ink-82)]">
								Belum ada penawaran yang cocok. Coba ubah uang muka atau tenor.
							</span>
						)}
					</div>
				) : null}
				<Button
					type="submit"
					size="lg"
					className="h-12 w-full rounded-none text-base font-bold"
					data-track="select_content"
					data-content-type="home_finder"
					data-item-id={sectionSlug}
				>
					Bandingkan Sekarang
					<ArrowRight aria-hidden="true" className="size-5" />
				</Button>
			</form>
		</section>
	);
}
