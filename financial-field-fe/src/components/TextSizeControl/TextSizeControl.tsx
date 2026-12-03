'use client';

import { ALargeSmall } from 'lucide-react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { applyTextSize, TEXT_SIZE_ATTRIBUTE, type TextSize } from '@/lib/textSize';

import styles from './TextSizeControl.module.css';

const OPTIONS: { size: TextSize; label: string }[] = [
	{ size: 's', label: 'Kecil' },
	{ size: 'm', label: 'Sedang' },
	{ size: 'l', label: 'Besar' },
];

// The <html> attribute is the source of truth (the layout's boot script sets it before paint).
function subscribe(onChange: () => void) {
	const observer = new MutationObserver(onChange);
	observer.observe(document.documentElement, { attributeFilter: [TEXT_SIZE_ATTRIBUTE] });
	return () => observer.disconnect();
}
const readSize = (): TextSize => {
	const value = document.documentElement.getAttribute(TEXT_SIZE_ATTRIBUTE);
	return value === 's' || value === 'l' ? value : 'm';
};
const serverSize = (): TextSize => 'm';

const POPOVER_ID = 'ffid-text-size';

// Sticky site header + topic strip: the picker counts as gone once it slides under them.
const UNDER_HEADER = '-120px 0px 0px 0px';

/**
 * Article text size picker: Kecil / Sedang / Besar, in the byline row. Once
 * the reader scrolls past it, a floating "Ukuran teks" button opens the same choice
 * over the text they are reading (native popover: tap outside / Escape closes).
 */
export function TextSizeControl() {
	const current = useSyncExternalStore(subscribe, readSize, serverSize);
	const inlineRef = useRef<HTMLDivElement>(null);
	const popoverRef = useRef<HTMLDivElement>(null);
	const [floating, setFloating] = useState(false);

	useEffect(() => {
		const inline = inlineRef.current;
		if (!inline) {
			return;
		}
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry) {
					return;
				}
				// Above the observed area = gone under the header, even while its top is
				// still on screen behind it (no further callback fires as it keeps going up).
				const scrolledPast =
					!entry.isIntersecting &&
					entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0);
				setFloating(scrolledPast);
				if (!scrolledPast && popoverRef.current?.matches(':popover-open')) {
					popoverRef.current.hidePopover();
				}
			},
			{ rootMargin: UNDER_HEADER },
		);
		observer.observe(inline);
		return () => observer.disconnect();
	}, []);

	// Each word is set in its own size, so the choice previews itself.
	const segments = (
		<div className={styles.segments}>
			{OPTIONS.map(({ size, label }) => (
				<button
					key={size}
					type="button"
					aria-pressed={current === size}
					className={styles.button}
					data-size={size}
					onClick={() => applyTextSize(size)}
				>
					{label}
				</button>
			))}
		</div>
	);

	return (
		<>
			<div ref={inlineRef} role="group" aria-label="Ukuran teks" className={styles.root}>
				<span className={styles.mark} aria-hidden="true">
					<ALargeSmall size={22} strokeWidth={2.25} />
				</span>
				<span className={`type-meta ${styles.caption}`} aria-hidden="true">
					Ukuran teks
				</span>
				{segments}
			</div>
			{floating ? (
				<button type="button" popoverTarget={POPOVER_ID} className={styles.fab}>
					<ALargeSmall aria-hidden size={20} strokeWidth={2.25} />
					<span>Ukuran teks</span>
				</button>
			) : null}
			<div ref={popoverRef} id={POPOVER_ID} popover="auto" className={styles.popover}>
				<div role="group" aria-label="Pilih ukuran teks" className={styles.popoverGroup}>
					<span className="type-meta" aria-hidden="true">
						Ukuran teks
					</span>
					{segments}
				</div>
			</div>
		</>
	);
}
