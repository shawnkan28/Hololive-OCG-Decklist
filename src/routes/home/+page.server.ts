import type { PageServerLoad, Actions } from './$types';
import type { DisplayCard, SetOption, TalentOption, RarityOption } from '$lib/types';
import { getGalleryCards } from '$lib/server/queries';
import db from '$lib/server/db';

export type Resp = {
	cardList: DisplayCard[];
	totalCards: number;
	options: { talents: TalentOption[]; sets: SetOption[]; rarities: RarityOption[] };
	has_more: boolean;
};

export const load: PageServerLoad = async (): Promise<Resp> => {
	// const size = Number(url.searchParams.get('size')) || 60;

	const cardData = getGalleryCards({ page_size: -1 });
	// const has_more = cardData.length > size;

	// Total Count of Printing
	const count_stmt = db.prepare('SELECT COUNT(*) FROM printings').pluck().get() as number;

	return {
		cardList: cardData,
		has_more: false,
		options: {
			talents: db
				.prepare('SELECT id, name_en, name_jp, unit FROM talents ORDER BY name_en ASC')
				.all() as TalentOption[],
			sets: db
				.prepare('SELECT id, label, name_jp, name_en FROM sets ORDER BY sort_order ASC')
				.all() as SetOption[],
			rarities: db
				.prepare('SELECT id, hex FROM rarities ORDER BY sort_order ASC')
				.all() as RarityOption[]
		},
		totalCards: count_stmt
	};
};

export const actions: Actions = {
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
