/** Group a numeric string with commas: "29800" → "29,800". */
export function withCommas(value: number | string): string {
	const raw = String(value).trim();
	const match = raw.match(/^(-?)(\d+)(?:\.(\d+))?$/);
	if (!match) return raw;

	const [, sign, whole, fraction] = match;
	const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
	return fraction == null ? `${sign}${grouped}` : `${sign}${grouped}.${fraction}`;
}
