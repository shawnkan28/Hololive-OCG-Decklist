import type { CardType, DisplayCard, SortField } from '$lib/types';

type SearchOptions = {
	card_type: CardType;
	search_text?: string;
	rarities?: string[];
	talents?: string[];
	sets?: string[];
	sort_by?: SortField[];
};

// Set SEARCH_FIELDS typed to any parameters from DisplayCard Type
type StringKeys<T> = { [K in keyof T]: T[K] extends string ? K : never }[keyof T];
const SEARCH_FIELDS: StringKeys<DisplayCard>[] = ['card_number', 'name_en'];

export const search_sort = (
	data: DisplayCard[],
	{
		card_type,
		search_text = '',
		rarities = [],
		talents = [],
		sets = [],
		sort_by = ['card_number']
	}: SearchOptions
): DisplayCard[] => {
	// Filter by Search Text - Filter on the card number and name of card.
	let filtered = data.filter((d) =>
		SEARCH_FIELDS.some((key) => d[key].toLowerCase().includes(search_text))
	);

	// Filter by card_type - Missing / Owned / All
	if (card_type !== 'all cards')
		filtered = filtered.filter(
			(d) => (card_type === 'owned' && d.is_owned) || (card_type === 'missing' && !d.is_owned)
		);

	// Filter by rarities - RR / N / C / UR / HR / etc...
	if (rarities.length > 0)
		filtered = filtered.filter((d) => rarities.some((key) => d['rarity_id'] === key));
	
    // Filter by talents - subaru / choco / noel / etc ...
    if(talents.length > 0 ) filtered = filtered.filter(d => talents.some((key) => d['talent_id']))

    return filtered;
};
