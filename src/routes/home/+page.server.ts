import type { PageServerLoad, Actions } from './$types';
import type { OwnedCard, DisplayCard, DisplayModal } from '$lib/types';
// import path from 'node:path';
// import fs from 'node:fs/promises';
import db from '$lib/server/db';
import { fail } from '@sveltejs/kit';

// const filePath = path.resolve('data/app.json');
export type Resp = {
	cardList: DisplayCard[];
	ownedCards: OwnedCard[];
};

export const load: PageServerLoad = async (): Promise<Resp> => {
	const query = `		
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
		GROUP BY printings.name_en, printings.art_url, printings.rarity_id, cards.card_number
		ORDER BY sets.id ASC, rarities.sort_order ASC
		LIMIT 10
	`;

	let cardData = db.prepare(query).all() as (DisplayCard & { color_id_json?: string })[];
	cardData = cardData.map(({ color_id_json, ...c }) => ({
		...c,
		colors: color_id_json ? JSON.parse(color_id_json) : []
	}));

	const rsp: Resp = {
		cardList: cardData,
		ownedCards: []
	};

	return rsp;
};

export const actions: Actions = {
	getCard: async ({ request }): Promise<DisplayModal | null> => {
		const formData = await request.formData();
		const printing_id = Number(formData.get('printing_id'));

		if (!Number.isInteger(printing_id)) {
			console.error(`printing id is not a valid numeral. printing_id: ${printing_id}`);
			return null;
		}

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
		let cardData = db.prepare(query).get(printing_id) as DisplayModal & {
			color_id_json?: string;
			effects_json?: string;
		};

		// process the effects into a proper json structure;
		cardData = {
			...cardData,
			colors: cardData.color_id_json ? JSON.parse(cardData.color_id_json) : [],
			effects: cardData.effects_json ? JSON.parse(cardData.effects_json) : []
		};
		delete cardData.color_id_json;
		delete cardData.effects_json;

		return cardData;
	},

	updateCollection: async ({ request }) => {
		const formData = await request.formData();
		const identifier = formData.get('identifier')?.toString();
		const owned = formData.get('owned')?.toString();
		const quantity = Number(formData.get('quantity') ?? '0');
		const location = formData.get('location')?.toString();

		console.log(identifier);
		console.log(owned);
		console.log(quantity);
		console.log(location);

		// const fileContent = await fs.readFile(filePath, 'utf-8');
		// let jData: { ownedCards: OwnedCard[] };
		// if (!fileContent.trim()) {
		// 	jData = { ownedCards: [] };
		// } else {
		// 	jData = JSON.parse(fileContent);
		// }

		// // Add Owned
		// if (owned === 'Owned') {
		// 	const alrOwned = jData['ownedCards'].filter((i) => i.id === identifier).length > 0;
		// 	if (!alrOwned && identifier) {
		// 		jData['ownedCards'].push({ id: identifier, qty: quantity, location: location });
		// 	}
		// }
		// // Remove Owned
		// else {
		// 	jData['ownedCards'] = jData['ownedCards'].filter((i) => i.id !== identifier);
		// }
		// console.log(jData);
		// await fs.writeFile(filePath, JSON.stringify(jData, null, 2), 'utf-8');
	}
};
