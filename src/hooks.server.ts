import type { ServerInit } from '@sveltejs/kit/hooks';
import { importIfEmpty } from '$lib/server/import';
import db from '$lib/server/db';

export const init: ServerInit = () => {
	importIfEmpty(db);
};
