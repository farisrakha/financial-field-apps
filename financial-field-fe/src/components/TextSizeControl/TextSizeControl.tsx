'use client';

import { useSyncExternalStore } from 'react';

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

/** Article text size picker: Kecil / Sedang / Besar. */
export function TextSizeControl() {
	const current = useSyncExternalStore(subscribe, readSize, serverSize);

	return (
		<div role="group" aria-label="Ukuran teks" className={styles.root}>
			<span className={`type-meta ${styles.caption}`} aria-hidden="true">
				Ukuran teks
			</span>
			{OPTIONS.map(({ size, label }) => (
				<button
					key={size}
					type="button"
					aria-label={label}
					aria-pressed={current === size}
					className={styles.button}
					data-size={size}
					onClick={() => applyTextSize(size)}
				>
					A
				</button>
			))}
		</div>
	);
}
