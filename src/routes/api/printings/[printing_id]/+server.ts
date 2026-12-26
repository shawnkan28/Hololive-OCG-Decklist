import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';
import db from '$lib/server/db';
import type { DisplayModal } from '$lib/types';

export const GET: RequestHandler = ({ params }) => {
	const id = Number(params.printing_id);
	if (!Number.isInteger(id)) error(404, 'Not Found');

	const query = `
			SELECT 
				printings.name_en, printings.art_url, printings.rarity_id, printings.id AS printing_id,
				sets.label AS set_label, sets.color AS set_color, cards.card_number, JSON_GROUP_ARRAY(cards.color) AS color_id_json,
				JSON_GROUP_ARRAY(JSON_OBJECT('effect_text', effects.effect_text, 'effect_type_id', effects.effect_type_id)) AS effects_json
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
			LEFT JOIN card_effects ON card_effects.card_id = cards.card_id
			LEFT JOIN effects ON effects.id = card_effects.effect_id
			WHERE printings.id = ?
			GROUP BY printings.name_en, printings.art_url, printings.rarity_id, cards.card_number
		`;

	let cardData = db.prepare(query).get(id) as DisplayModal & {
		color_id_json?: string;
		effects_json?: string;
	};
    
    // Data not found
	if(!cardData) return error(400, {message: `printing_id: ${id} is not a valid id number.`});

	// Process cardData
	cardData = {
		...cardData,
		colors: cardData.color_id_json ? JSON.parse(cardData.color_id_json) : [],
		effects: cardData.effects_json ? JSON.parse(cardData.effects_json) : []
	};
	delete cardData.color_id_json;
	delete cardData.effects_json;

	return json(cardData);
};
