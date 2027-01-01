import type { Database } from 'better-sqlite3';
import {
	types,
	sub_types,
	colors,
	rarities,
	talents,
	effect_types
} from '$lib/data/fresh_install/categories';

// Files from the fresh_install files that has all the set details
const ALL_FILES = import.meta.glob('$lib/data/fresh_install/sets/*.js', {
	eager: true,
	import: 'cards'
});

type TableSchema = {
	create?: string;
	insert?: string;
	values?: readonly object[];
	index?: string;
};

export type Effects = {
	effect_text: string;
	effect_type_id: string;
	effect_ver: number;
};

export type SQLCard = {
	set: string;
	setLabel: string;
	rarity: string;
	number: string;
	name: string;
	nameEn: string;
	talents: string[];
	colors: string[];
	url: string;
	cardType: string;
	image: string;
	imagePath: string;
	isErrata: boolean;
	effects: { type: string; text: string }[];
};
export type SetFile = { set: { code: string }; cards: SQLCard[] };

const SCHEMA: Record<string, TableSchema> = {
	types: {
		create: `
			CREATE TABLE types (
				id TEXT PRIMARY KEY
			);
		`,
		insert: `INSERT INTO types (id) VALUES (@id)`,
		values: types
	},
	sub_types: {
		create: `
			CREATE TABLE sub_types (
				id TEXT PRIMARY KEY
			);
		`,
		insert: `INSERT INTO sub_types (id) VALUES (@id)`,
		values: sub_types
	},
	colors: {
		create: `
			CREATE TABLE colors (
				id TEXT PRIMARY KEY,
				hex TEXT NOT NULL
			);
		`,
		insert: `INSERT INTO colors (id, hex) VALUES (@id, @hex)`,
		values: colors
	},
	talents: {
		create: `
			CREATE TABLE talents (
				id TEXT PRIMARY KEY,
				name_en TEXT NOT NULL,
				name_jp TEXT NOT NULL,
				unit TEXT NOT NULL
			);
		`,
		insert: `INSERT INTO talents (id, name_en, name_jp, unit) VALUES (@id, @name, @name_jp, @unit)`,
		values: talents
	},
	rarities: {
		create: `
			CREATE TABLE rarities (
				id TEXT PRIMARY KEY,
				label TEXT NOT NULL,
				sort_order INTEGER NOT NULL DEFAULT 1,
				hex TEXT NOT NULL
			);
		`,
		insert: `INSERT INTO rarities (id, label, sort_order, hex) VALUES (@id, @label, @sort_order, @hex)`,
		values: rarities
	},
	sets: {
		create: `
			CREATE TABLE sets (
				id TEXT PRIMARY KEY,
				label TEXT,
				name_jp TEXT,
				name_en TEXT,
				color TEXT,
				sort_order INTEGER NOT NULL DEFAULT 1
			);
		`,
		insert: `INSERT INTO sets (id, label, name_jp, name_en, color, sort_order) VALUES (@id, @label, @name_jp, @name_en, @color, @sort_order)`
	},
	effect_types: {
		create: `
			CREATE TABLE effect_types (
				id TEXT PRIMARY KEY,
				label TEXT NOT NULL,
				card_type_id TEXT NOT NULL,
				FOREIGN KEY (card_type_id) REFERENCES types(id) ON DELETE RESTRICT
			);
		`,
		insert: `INSERT INTO effect_types (id, label, card_type_id) VALUES (@id, @label, @card_type_id)`,
		values: effect_types
	},
	cards: {
		create: `
			CREATE TABLE cards (
				id TEXT PRIMARY KEY,
				card_number TEXT NOT NULL,
				type_id TEXT NOT NULL,
				sub_type_id TEXT,
				FOREIGN KEY (type_id) REFERENCES types(id) ON DELETE RESTRICT,
				FOREIGN KEY (sub_type_id) REFERENCES sub_types(id) ON DELETE RESTRICT
			);	
		`,
		insert: `
			INSERT INTO cards (id, card_number, type_id, sub_type_id) 
			VALUES (@id, @number, @cardType, @cardSubType)
		`
	},
	card_talents: {
		create: `
			CREATE TABLE card_talents (
				card_id TEXT NOT NULL,
				talent_id TEXT NOT NULL,
				PRIMARY KEY (card_id, talent_id),
				FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE CASCADE,
				FOREIGN KEY (talent_id) REFERENCES talents(id) ON DELETE RESTRICT
			);
		`,
		insert: `INSERT INTO card_talents (card_id, talent_id) VALUES (@card_id, @a_id)`,
		index: `CREATE INDEX idx_card_talents_talent ON card_talents(talent_id);`
	},
	card_colors: {
		create: `
			CREATE TABLE card_colors (
				card_id TEXT NOT NULL,
				color_id TEXT NOT NULL,
				PRIMARY KEY (card_id, color_id),
				FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE CASCADE,
				FOREIGN KEY (color_id) REFERENCES colors(id) ON DELETE RESTRICT
			);
		`,
		insert: `INSERT INTO card_colors (card_id, color_id) VALUES (@card_id, @a_id)`,
		index: `CREATE INDEX idx_card_colors_color ON card_colors(color_id);`
	},
	effects: {
		create: `
			CREATE TABLE effects (
				id INTEGER PRIMARY KEY AUTOINCREMENT,
				effect_text TEXT NOT NULL,
				effect_type_id TEXT NOT NULL,
				effect_ver INTEGER NOT NULL DEFAULT 1,
				FOREIGN KEY (effect_type_id) REFERENCES effect_types(id) ON DELETE RESTRICT
			);
		`,
		insert: `
			INSERT INTO effects (effect_text, effect_type_id, effect_ver) 
			VALUES (@effect_text, @effect_type_id, @effect_ver)
		`
	},
	card_effects: {
		create: `
			CREATE TABLE card_effects (
				card_id TEXT NOT NULL,
				effect_id INTEGER NOT NULL,
				PRIMARY KEY (card_id, effect_id),
				FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE CASCADE,
				FOREIGN KEY (effect_id) REFERENCES effects(id) ON DELETE RESTRICT 
			);
		`,
		insert: `
			INSERT INTO card_effects (card_id, effect_id)
			SELECT @card_id, id FROM effects WHERE effect_type_id = @effect_type_id AND effect_text = @effect_text
		`,
		index: `CREATE INDEX idx_card_effects_effect ON card_effects(effect_id);`
	},
	printings: {
		create: `
			CREATE TABLE printings (
				id INTEGER PRIMARY KEY AUTOINCREMENT,
				name_en TEXT NOT NULL,
				name_jp TEXT NOT NULL,
				art_url TEXT,
				ref_url TEXT NOT NULL,
				art_path TEXT,
				rarity_id TEXT NOT NULL,
				card_id TEXT NOT NULL,
				FOREIGN KEY (rarity_id) REFERENCES rarities(id) ON DELETE RESTRICT,
				FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE RESTRICT
			);
		`,
		insert: `
			INSERT INTO printings (name_en, name_jp, art_url, ref_url, rarity_id, card_id, art_path)
			VALUES (@name_en, @name_jp, @art_url, @ref_url, @rarity_id, @card_id, @art_path)
		`,
		index: `CREATE INDEX idx_printings_card ON printings(card_id);`
	},
	printing_sets: {
		create: `
			CREATE TABLE printing_sets (
				printing_id INTEGER NOT NULL,
				set_id TEXT NOT NULL,
				PRIMARY KEY (printing_id, set_id),
				FOREIGN KEY (printing_id) REFERENCES printings(id) ON DELETE CASCADE,
				FOREIGN KEY (set_id) REFERENCES sets(id) ON DELETE RESTRICT
			);
		`,
		insert: `
			INSERT INTO printing_sets (printing_id, set_id)
			SELECT id, @set_id FROM printings 
			WHERE name_en = @name_en 
			AND art_url = @art_url
			AND rarity_id = @rarity_id
			AND card_id = @card_id
		`,
		index: `CREATE INDEX idx_printing_sets_set ON printing_sets(set_id);`
	},
	owned: {
		create: `
			CREATE TABLE owned (
				id INTEGER PRIMARY KEY AUTOINCREMENT,
				printing_id INTEGER NOT NULL,
				location TEXT,
				qty INTEGER,
				FOREIGN KEY (printing_id) REFERENCES printings(id) ON DELETE RESTRICT
			);
		`,
		insert: `
			INSERT INTO owned (printing_id, location, qty) 
			SELECT id, @location, @qty FROM printings
			WHERE card_id = @card_id
			AND rarity_id = @rarity_id
			LIMIT 1;
		`
	}
};

export type TableName = keyof typeof SCHEMA;
export type DB = Database;
export const TABLENAMES: TableName[] = Object.entries(SCHEMA).map(([name]) => name as TableName);

export const tableExists = (name: string, db: DB) => {
	return (
		(
			db
				.prepare(
					"SELECT EXISTS (SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?) AS e"
				)
				.get(name) as { e: 0 | 1 }
		).e === 1
	);
};

const indexExists = (name: string, db: DB) => {
	return (
		db
			.prepare("SELECT EXISTS (SELECT 1 FROM sqlite_master WHERE type = 'index' and name = ?)")
			.pluck()
			.get(name) === 1
	);
};

export function createTable(t: TableName, db: DB) {
	const query = SCHEMA[t].create;
	if (!query) {
		console.log(
			`\tTable Name: ${t}, table schema not defined. Please go to table.ts to update the schema.`
		);
		return;
	}
	db.exec(query);
}

export function isEmpty(t: TableName, db: DB) {
	return db.prepare(`SELECT NOT EXISTS (SELECT 1 FROM ${t})`).pluck().get() === 1;
}

export function insert(t: TableName, db: DB, d?: object[]) {
	const insertStmt = SCHEMA[t]['insert'] ?? undefined;
	if (!insertStmt) {
		console.error(`\tTable Name: ${t}, No Insert Statement found. Failed to insert.`);
		return;
	}

	const data = SCHEMA[t]['values'] ?? d ?? [];
	if (data.length === 0) {
		console.error(
			`\tTable Name: ${t}, No values found in Schema and no data provided into function. Failed to insert.`
		);
		return;
	}

	console.log(`\tTable Name: ${t}, Table Empty. Inserting Table Data ...`);
	const query = db.prepare(insertStmt);
	data.forEach((r) => {
		try {
			// Instructions to add the row to the database, the mapped value from the
			// data to the query is through the @ mapping.
			// Make sure that the json dataset also has the same key name
			query.run(r);
		} catch (e) {
			console.error(`\tTable Name: ${t}, Insert Failed: `, query, r);
			throw e;
		}
	});
}

export function createIndexing(t: TableName, db: DB) {
	const query = SCHEMA[t].index;

	if (query && !indexExists(t, db)) {
		console.log(`\tTable Name: ${t}, Index created: ${query}`);
		db.exec(query);
		db.pragma(`index_list(${t})`);
	}
}

export function getSetFiles(
	type: 'name' | 'full_path' | 'content' | 'all' = 'name',
	searchSet: string = ''
) {
	if (type === 'name') {
		return Object.entries(ALL_FILES).map((d) =>
			d[0]
				.split('/')
				.pop()!
				.replace(/\.[^.]+$/, '')
		);
	} else if (type === 'full_path') {
		return Object.entries(ALL_FILES).map((d) => d[0]);
	} else if (type === 'content') {
		let data: SetFile[] = Object.entries(ALL_FILES).map((d) => d[1] as SetFile);
		if (searchSet !== '') {
			data = data.filter((d) => d.set.code?.includes(searchSet));
		}
		return data;
	} else if (type === 'all') {
		return Object.entries(ALL_FILES);
	} else {
		console.error(`type can either be 'name' or 'full_path'. selected type: ${type}`);
		return [];
	}
}
