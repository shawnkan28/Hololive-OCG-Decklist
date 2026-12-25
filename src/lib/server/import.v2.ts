import { dev } from '$app/environment';

import type { DB, TableName, SetFile, SQLCard } from './table';
import { isEmpty, insert, TABLENAMES, tableExists, getSetFiles } from './table';

export function importIfEmpty(db: DB) {
	if (dev) {
		process(db);
	} else {
		db.transaction(() => {
			process(db);
		});
	}
}

function process(db: DB) {
	console.log('Importing Data to Database ...');
	importCategories(db);
	// getMainTables();
	console.log('Importing Database Completed.');
}

function importCategories(db: DB) {
	const mainData = getMainTables();

	TABLENAMES.forEach((t: TableName) => {
		if (!tableExists(t, db)) {
			console.log(`\tTable Name: ${t}, table doesnt exist. No Data inserted.`);
			return;
		}

		if (isEmpty(t, db)) {
			// import specialized Tables
			if (t === 'sets') insert(t, db, getSets());
			else if (t === 'cards' || t === 'card_talents' || t === 'card_colors')
				insert(t, db, mainData[t]);
			// Generic Import statement
			else insert(t, db);
		} else {
			console.log(`\tTable Name: ${t}, Table is not empty so no data will be imported.`);
		}
	});
}

function getSets() {
	const setContent: SetFile[] = getSetFiles('content') as SetFile[];
	const setNames = setContent.map((d) => d.set); // e.g. of set Name = {code: 'yell01', label: 'cheer', nameEn; 'Cheer'}

	return setNames;
}

// The data to process is probelmatic as we need to split each object between multiple tables.
// cards / printing / card_effects
// Then finally we need to link them up.
function getMainTables() {
	let results: SQLCard[] = [];
	let card_talents: { card_id: string; a_id: string }[] = [];
	let card_colors: { card_id: string; a_id: string }[] = [];
	let effects: object[] = [];

	// Get Card Table Data
	const setContent: SetFile[] = getSetFiles('content') as SetFile[];
	for (const data of setContent) {
		const cards = data.cards.map((d) => ({
			...d,
			id: d.number.toLowerCase()
		}));

		// Prcess each card item to extract data for link tables
		const talentData: { card_id: string; a_id: string }[] = getArrayAttribute(cards, 'talents');
		const cardColors: { card_id: string; a_id: string }[] = getArrayAttribute(cards, 'colors');
		// const effectData: object[] = get

		results = [...results, ...cards];
		card_talents = [...card_talents, ...talentData];
		card_colors = [...card_colors, ...cardColors];
	}

	// Get only unique cards with unique card number
	results = [...new Map(results.map((c) => [c.number, c])).values()];
	card_talents = [...new Map(card_talents.map((c) => [c.card_id, c])).values()];
	card_colors = [...new Map(card_colors.map((c) => [c.card_id, c])).values()];

	return {
		cards: results,
		card_talents,
		card_colors
	};
}

// JSON object in sets fresh_install has arrays so to break down arrays like talents and colors, we can use this.
function getArrayAttribute(
	cards: SQLCard[],
	type: 'colors' | 'talents'
): { card_id: string; a_id: string }[] {
	const talents: { card_id: string; a_id: string }[] = [];
	for (const c of cards) {
		for (const t of c[type]) {
			talents.push({
				card_id: c.number.toLocaleLowerCase(),
				a_id: t
			});
		}
	}
	return talents;
}
