import { getGalleryCards } from '$lib/server/queries';
import { json, error } from '@sveltejs/kit';

import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = ({ url }) => {
	// Get Page Size and Start Index from URL
	const page_size = Number(url.searchParams.get('size')) || -1;
	const start_num = Number(url.searchParams.get('start'));
	const rarities = url.searchParams.getAll('rarity');
	const talents = url.searchParams.getAll('talent');
	const sets = url.searchParams.getAll('set');
	const search_text = url.searchParams.get('search') ?? '';
	const card_type = url.searchParams.get('ct') ?? '';

	let sort = [];
	try {
		sort = JSON.parse(url.searchParams.get('sort') ?? '[]');
	} catch {
		error(400, `Invalid Sort provided: ${sort}`);
	}

	if (!Number.isInteger(page_size) || !Number.isInteger(start_num))
		error(404, `Either page_size or start_num is invalid. size: ${page_size}, start: ${start_num}`);

	try {
		const data = getGalleryCards({
			page_size: page_size > 0 ? page_size + 1 : -1,
			start_num,
			rarities,
			talents,
			sets,
			search_text,
			sort,
			card_type
		});
		const has_more = data.length > page_size;

		return json({ data: data.slice(0, page_size > 0 ? page_size : undefined), has_more });
	} catch (err) {
		console.error('GET /api/printings failed:', err);
		error(500, 'Could not load cards');
	}
};
