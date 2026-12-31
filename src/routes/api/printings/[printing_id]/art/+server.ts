import { error } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';
import path from 'node:path';
import db from '$lib/server/db';
import { readFile } from 'node:fs/promises';

const IMAGE_ROOT = path.resolve('card-images');
const art_stmt = db.prepare('SELECT art_path from printings where id = @printing_id').pluck();

export const GET: RequestHandler = async ({ params }) => {
	const id = Number(params.printing_id);
	if (!Number.isInteger(id)) error(404, `Provided Printing Id is not valid: ${id}`);

	// Find Path of Image
	const art_path = art_stmt.get({ printing_id: id }) as string | undefined;
	if (!art_path) error(404, `Art Path not found, for printing_id: ${id}`);
	const file_path = path.resolve(IMAGE_ROOT, art_path);

	// Get Image
	const data = await readFile(file_path).catch(() => {
		error(404, `Image not found. Path: ${file_path}`);
	});

	return new Response(data, {
		headers: {
			'Content-Type': 'image/webp',
			'Content-Length': String(data.length),
			'Cache-Control': 'public, max-age=86400' // Keep for a day
		}
	});
};
