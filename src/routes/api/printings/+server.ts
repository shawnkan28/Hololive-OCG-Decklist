import { getGalleryCards } from '$lib/server/queries';
import { json, error } from '@sveltejs/kit';

import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = ({ url }) => {
	// Get Page Size and Start Index from URL
	const page_size = Number(url.searchParams.get('size'));
	const start_num = Number(url.searchParams.get('start'));

	if (!page_size)
		error(404, `Either page_size or start_num is invalid. size: ${page_size}, start: ${start_num}`);

	const data = getGalleryCards({ page_size: page_size + 1, start_num });
	const has_more = data.length > page_size;

	return json({ data: data.slice(0, page_size), has_more });
};
