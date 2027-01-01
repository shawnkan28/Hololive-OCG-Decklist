import db from './db';
import type { DisplayCard, SortField, SortBy } from '$lib/types';
import type { Statement } from 'better-sqlite3';

type Props = {
	page_size?: number;
	start_num?: number;
	rarities?: string[];
	talents?: string[];
	sets?: string[];
	search_text?: string;
	sort?: SortBy[];
	card_type?: string;
};

const GALLERY_RAW = `		
		SELECT 
		printings.name_en, printings.art_url, printings.rarity_id, 
		printings.id AS printing_id, sets.label AS set_label,
		sets.color AS set_color,
		cards.card_number, JSON_GROUP_ARRAY(cards.color) AS color_id_json,
		CASE WHEN owned.id IS NOT NULL THEN 1 ELSE 0 END AS is_owned
		
		FROM printings 
		
		LEFT JOIN (
			SELECT 
				cards.id AS card_id, colors.hex AS color, 
				cards.card_number as card_number 
			FROM cards 
			INNER JOIN card_colors ON card_colors.card_id = cards.id 
			LEFT JOIN colors ON colors.id = card_colors.color_id
		) AS cards
		ON cards.card_id = printings.card_id
		LEFT JOIN printing_sets ON printing_sets.printing_id = printings.id
		LEFT JOIN sets ON sets.id = printing_sets.set_id
		LEFT JOIN rarities ON rarities.id = printings.rarity_id
		LEFT JOIN card_talents ON card_talents.card_id = printings.card_id
		LEFT JOIN talents ON talents.id = card_talents.talent_id
		LEFT JOIN owned ON owned.printing_id = printings.id
		
		WHERE (@rarities IS NULL OR rarities.id IN (SELECT value FROM JSON_EACH(@rarities)))
		AND (@talents IS NULL OR talents.id IN (SELECT value FROM JSON_EACH(@talents)))
		AND (@sets IS NULL OR sets.id IN (SELECT value FROM JSON_EACH(@sets)))
		AND (@search_text IS NULL OR printings.name_en LIKE @search_text OR set_label LIKE @search_text OR cards.card_number LIKE @search_text)
		AND (@card_type IS NULL OR @card_type = 'all cards' OR (@card_type = 'missing' AND owned.id IS NULL) OR (@card_type = 'owned' AND owned.id IS NOT NULL))

		GROUP BY printings.name_en, printings.art_url, printings.rarity_id, cards.card_number
		ORDER BY {{order}}, printings.id ASC
		LIMIT @page_size
		OFFSET @start_num
	`;

const SORT_COLUMNS: Record<SortField, string> = {
	name_en: 'printings.name_en',
	card_number: 'printings.card_id',
	rarity_order: 'rarities.sort_order',
	set: 'sets.sort_order'
};

// There are many unique combinations of sort so to ensure that no unique combination of sort is ran multiple times, we are using a cache.
const stmt_cache = new Map<string, Statement>();
// Prepare is ran only on every unique combinations of order.
const galleryStmt = (sort: SortBy[]) => {
	let sort_str = ' sets.sort_order ASC, rarities.sort_order ASC';
	if (sort.length > 0) {
		sort_str = sort
			.map((d) => `${SORT_COLUMNS[d.value]} ${d.is_ascending ? 'ASC' : 'DESC'}`)
			.join(', ');
	}
	let stmt = stmt_cache.get(sort_str);
	if (!stmt) {
		stmt = db.prepare(GALLERY_RAW.replace('{{order}}', sort_str));
		stmt_cache.set(sort_str, stmt);
	}

	return stmt;
};

/**
 * Search Gallery Cards.
 * @param page_size - For each retreival, how many to extract.
 * @param start_num - Where to start the retrieval from.
 */
export const getGalleryCards = ({
	page_size = 99,
	start_num = 0,
	rarities = [],
	talents = [],
	sets = [],
	search_text = '',
	sort = [],
	card_type = ''
}: Props = {}): DisplayCard[] => {
	const gallery_stmt = galleryStmt(sort);
	let data = gallery_stmt.all({
		page_size,
		start_num,
		rarities: rarities.length > 0 ? JSON.stringify(rarities) : null,
		talents: talents.length > 0 ? JSON.stringify(talents) : null,
		sets: sets.length > 0 ? JSON.stringify(sets) : null,
		search_text: search_text === '' ? null : '%' + search_text + '%',
		card_type: card_type === '' ? null : card_type
	}) as (DisplayCard & {
		color_id_json?: string;
	})[];

	// process data json string fields to proper json structure
	data = data.map(({ color_id_json, ...d }) => ({
		...d,
		colors: color_id_json ? JSON.parse(color_id_json) : []
	}));
	return data;
};
