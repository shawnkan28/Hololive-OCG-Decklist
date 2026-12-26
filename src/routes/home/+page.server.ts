import type { PageServerLoad, Actions } from './$types';
import type { DisplayCard } from '$lib/types';
import { getGalleryCards } from '$lib/server/queries';
import db from '$lib/server/db';

export type Resp = {
	cardList: DisplayCard[];
	totalCards: number;
	has_more: boolean;
};

export const load: PageServerLoad = async ({ url }): Promise<Resp> => {
	const size = Number(url.searchParams.get('size')) || 60;

	const cardData = getGalleryCards({ page_size: size + 1 });
	const has_more = cardData.length > size;

	// Total Count of Printing
	const count_stmt = db.prepare('SELECT COUNT(*) FROM printings').pluck().get() as number;
	console.log(count_stmt);
	return {
		cardList: cardData.slice(0, size),
		has_more,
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
