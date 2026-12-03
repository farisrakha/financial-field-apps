/** Reader's article text size (Kecil / Sedang / Besar). Medium is the default and sets nothing. */
export const TEXT_SIZES = ['s', 'm', 'l'] as const;
export type TextSize = (typeof TEXT_SIZES)[number];

export const TEXT_SIZE_KEY = 'ffid_text_size';
export const TEXT_SIZE_ATTRIBUTE = 'data-ffid-text';

/** Runs in <head> before paint so a saved size never makes the text jump. */
export const TEXT_SIZE_BOOT_SCRIPT = `try{var s=localStorage.getItem("${TEXT_SIZE_KEY}");if(s==="s"||s==="l"){document.documentElement.setAttribute("${TEXT_SIZE_ATTRIBUTE}",s)}}catch(e){}`;

export function applyTextSize(size: TextSize) {
	const html = document.documentElement;
	if (size === 'm') {
		html.removeAttribute(TEXT_SIZE_ATTRIBUTE);
	} else {
		html.setAttribute(TEXT_SIZE_ATTRIBUTE, size);
	}
	try {
		localStorage.setItem(TEXT_SIZE_KEY, size);
	} catch {
		// ponytail: private mode / storage off: the size still applies for this page.
	}
}
