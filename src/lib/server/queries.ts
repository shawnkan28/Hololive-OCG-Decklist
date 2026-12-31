import db from './db';
import type { DisplayCard } from '$lib/types';

type Props = {
	page_size?: number;
	start_num?: number;
	rarities?: string[];
	talents?: string[];
	sets?: string[];
	search_text?: string;
};

// Sql statement that loads when server initialize so that subsequent calls will be quick and doesnt
// consume much in memory. This process just allows the sql server to check if query is valid, it doesnt run it.
const gallery_stmt = db.prepare(`		
		SELECT 
		printings.name_en, printings.art_url, printings.rarity_id, 
		printings.id AS printing_id, sets.label AS set_label,
		sets.color AS set_color,
		cards.card_number, JSON_GROUP_ARRAY(cards.color) AS color_id_json 
		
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
		
		WHERE (@rarities IS NULL OR rarities.id IN (SELECT value FROM JSON_EACH(@rarities)))
		AND (@talents IS NULL OR talents.id IN (SELECT value FROM JSON_EACH(@talents)))
		AND (@sets IS NULL OR sets.id IN (SELECT value FROM JSON_EACH(@sets)))
		AND (@search_text IS NULL OR printings.name_en LIKE @search_text OR set_label LIKE @search_text OR cards.card_number LIKE @search_text)

		GROUP BY printings.name_en, printings.art_url, printings.rarity_id, cards.card_number
		ORDER BY sets.sort_order ASC, rarities.sort_order ASC, printings.id ASC
		LIMIT @page_size
		OFFSET @start_num
	`);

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
	search_text = ''
}: Props = {}): DisplayCard[] => {
	let data = gallery_stmt.all({
		page_size,
		start_num,
		rarities: rarities.length > 0 ? JSON.stringify(rarities) : null,
		talents: talents.length > 0 ? JSON.stringify(talents) : null,
		sets: sets.length > 0 ? JSON.stringify(sets) : null,
		search_text: search_text === '' ? null : '%' + search_text + '%'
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
