import { getGalleryCards } from '$lib/server/queries';
import { json, error } from '@sveltejs/kit';

import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = ({ url }) => {
	// Get Page Size and Start Index from URL
	const page_size = Number(url.searchParams.get('size'));

	if (!page_size) error(404, `Either page_size is invalid. size: ${page_size}`);

	const data = getGalleryCards({ page_size });

	return json(data);
};
