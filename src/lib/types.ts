export type CardSkill = {
	name: string;
	text: string;
};

export type CardArt = {
	text: string;
};

// DisplayCard is only parameters used for when you want to
// display data on the screen. E.g. when displaying in gallery, what are the
// values you actually need to just display the data. Don't include the filtering.
export type DisplayCard = {
	printing_id: number;
	name_en: string;
	ref_url: string;
	art_url: string;
	rarity_id: string;
	card_number: string;
	colors: string[];
	set_label: string;
	set_color: string;
	is_owned: number; // 0 is false, 1 is true
};
// This is used to identify fields that can be edited by users.
export type DisplayModal = DisplayCard & {
	effects: { effect_text: string; effect_type_id: string }[];
};
// Talents Columns used
export type TalentOption = {
	id: string;
	name_en: string;
	name_jp: string;
	unit: string;
};
// Set Details used
export type SetOption = {
	id: string;
	label: string;
	name_jp: string;
	name_en: string;
};

export type RarityOption = {
	id: string;
	hex: string;
};

export type SearchField = 'number' | 'nameEn' | 'rarity';
export type SortField = 'name_en' | 'card_number' | 'rarity_order' | 'set';
export type SortBy = { is_ascending: boolean; value: SortField };
export type CardType = 'all cards' | 'owned' | 'missing';
