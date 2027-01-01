import { dev } from '$app/environment';

import type { DB, TableName, SetFile, SQLCard, Effects } from './table';
import { isEmpty, insert, TABLENAMES, tableExists, getSetFiles } from './table';
import { readFileSync } from 'node:fs';
import path from 'node:path';

type CardAttribute = { card_id: string; a_id: string };
type CardEffect = { card_id: string; effect_type_id: string; effect_text: string };
type Printing = {
	name_en: string;
	name_jp: string;
	art_url: string;
	ref_url: string;
	rarity_id: string;
	card_id: string;
	art_path: string;
};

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
			else if (
				t === 'cards' ||
				t === 'card_talents' ||
				t === 'card_colors' ||
				t === 'card_effects' ||
				t === 'effects' ||
				t === 'printings'
			)
				insert(t, db, mainData[t]);
			else if (t === 'printing_sets') insert(t, db, mainData['printings']);
			else if (t === 'owned') {
				const parsed = getOwned(t);
				insert(t, db, parsed);
			}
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

function getOwned(
	t: string
): { card_id: string; rarity_id: string; qty: number; location: string | null }[] {
	const file = path.resolve('data/config/app.json');
	let owned_cards: { id: string; qty?: number; location?: string }[] = [];
	try {
		const data = JSON.parse(readFileSync(file, 'utf-8')) as {
			ownedCards: { id: string; qty?: number; location?: string }[];
		};
		owned_cards = data.ownedCards;
	} catch {
		console.error(`\tTable Name: ${t}, ${file} not found. No Data inserted.`);
		// console.error(e);
	}

	return owned_cards.map((d) => {
		const [card_no1, card_no2, rarity] = d.id.split('-');
		return {
			card_id: card_no1 + '-' + card_no2,
			rarity_id: rarity.toUpperCase(),
			qty: d.qty ?? 1,
			location: d.location ?? null
		};
	});
}

// The data to process is probelmatic as we need to split each object between multiple tables.
// cards / printing / card_effects
// Then finally we need to link them up.
function getMainTables() {
	let results: SQLCard[] = [];
	let card_talents: CardAttribute[] = [];
	let card_colors: CardAttribute[] = [];
	let effects: Effects[] = [];
	let card_effects: CardEffect[] = [];
	let printings: Printing[] = [];

	// Get Card Table Data
	const setContent: SetFile[] = getSetFiles('content') as SetFile[];
	for (const data of setContent) {
		const cards = data.cards.map((d) => ({
			...d,
			id: d.number.toLowerCase()
		}));

		// Prcess each card item to extract data for link tables
		const talentData: CardAttribute[] = getArrayAttribute(cards, 'talents');
		const cardColors: CardAttribute[] = getArrayAttribute(cards, 'colors');
		const effectData: (Effects & { card_id: string })[] = getEffects(cards);
		const cardEffect: CardEffect[] = effectData.map((e) => ({
			card_id: e.card_id,
			effect_type_id: e.effect_type_id,
			effect_text: e.effect_text
		}));
		const printingData: (Printing & { set_id: string })[] = data.cards.map((d) => ({
			name_en: d.nameEn,
			name_jp: d.name,
			art_url: d.image,
			ref_url: d.url,
			rarity_id: d.rarity,
			card_id: d.number.toLowerCase(),
			set_id: d.set,
			art_path: d.imagePath
		}));

		results = [...results, ...cards];
		card_talents = [...card_talents, ...talentData];
		card_colors = [...card_colors, ...cardColors];
		effects = [...effects, ...effectData];
		card_effects = [...card_effects, ...cardEffect];
		printings = [...printings, ...printingData];
	}

	// Get only unique cards with unique card number
	results = [...new Map(results.map((c) => [c.number, c])).values()];
	card_talents = [...new Map(card_talents.map((r) => [`${r.card_id}|${r.a_id}`, r])).values()];
	card_colors = [...new Map(card_colors.map((r) => [`${r.card_id}|${r.a_id}`, r])).values()];
	effects = [...new Map(effects.map((r) => [`${r.effect_text}|${r.effect_type_id}`, r])).values()];
	card_effects = [
		...new Map(
			card_effects.map((c) => [`${c.card_id}|${c.effect_type_id}|${c.effect_text}`, c])
		).values()
	];
	printings = [
		...new Map(
			printings.map((r) => [`${r.name_en}|${r.art_url}|${r.rarity_id}|${r.card_id}`, r])
		).values()
	];

	return {
		cards: results,
		card_talents,
		card_colors,
		effects,
		card_effects,
		printings
	};
}

// JSON object in sets fresh_install has arrays so to break down arrays like talents and colors, we can use this.
function getArrayAttribute(cards: SQLCard[], type: 'colors' | 'talents'): CardAttribute[] {
	const talents: CardAttribute[] = [];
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

function getEffects(cards: SQLCard[]): (Effects & { card_id: string })[] {
	const results: (Effects & { card_id: string })[] = [];
	for (const c of cards) {
		for (const e of c.effects) {
			results.push({
				card_id: c.number.toLowerCase(),
				effect_text: e.text,
				effect_type_id: e.type,
				effect_ver: c.isErrata ? 2 : 1
			});
		}
	}
	return results;
}
