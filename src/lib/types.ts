export type OwnedCard = Card & {
	id: string;
	qty?: number;
	location?: string;
	owned?: boolean;
};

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
}

export type Card = {
	id: number;
	set_id: string;
	rarity: string;
	card_number: string;
	name_jp: string;
	name_en: string;
	url_yyt: string;
	url_img: string;
	card_type: string;
	official_name?: string;
	// set: string;
	// setLabel: string;
	// rarity: string;
	// number: string;
	// name: string;
	// nameEn: string;
	// talents: string[];
	// colors: string[];
	// price: string;
	// marketprice: { date: string; price: number; src: string }[];
	// stock: string;
	// stockCount: number | null;
	// inStock: boolean;
	// url: string;
	// image: string;
	// cardType?: string;
	// tags?: string[];
	// life?: number;
	// hp?: number;
	// bloomLevel?: string;
	// batonPass?: string[];
	// stageSkill?: CardSkill;
	// oshiSkill?: CardSkill;
	// spOshiSkill?: CardSkill;
	// arts?: CardArt[];
	// abilityText?: string;
	// extra?: string;
	// officialId?: number;
	// officialName?: string;
	// officialImage?: string;
	// illustrator?: string;
	// addedDate?: Date;
	// owned?: boolean;
	// location?: string;
	// qty?: number;
};

export type SetInfo = {
	code: string;
	label: string;
	name: string;
	nameEn: string;
	color: string;
	url: string;
};

export type RarityInfo = {
	code: string;
	color: string;
	id: number;
};

export type ColorInfo = {
	code: string;
	jp: string;
	en: string;
	hex: string;
};

export type TalentInfo = {
	id: string;
	en: string;
	jp: string;
};

export type SearchField = 'number' | 'nameEn' | 'rarity';
export type SortField = 'name_en' | 'card_number' | 'rarity_order' | 'set';
export type SortBy = { is_ascending: boolean; value: SortField };
export type CardType = 'all cards' | 'owned' | 'missing';
