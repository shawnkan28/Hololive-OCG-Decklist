import Database from 'better-sqlite3';
import metaData from '$lib/data/meta.json';
import appData from '../../../data/app.json';

type DB = Database.Database;

function isEmpty(db: DB, table: string) {
	return db.prepare(`SELECT NOT EXISTS (SELECT 1 FROM ${table})`).pluck().get() === 1;
}

function insertAll(db: DB, stmt: string, data: object[]) {
	const insertStmt = db.prepare(stmt);
	for (const row of data) {
		try {
			insertStmt.run(row);
		} catch (e) {
			console.error('Insert failed: ', stmt, row);
			throw e;
		}
	}
}

function searchCard(
	db: DB,
	card_num: string,
	rarity: string,
	set: string,
	errata: 'pre' | 'post' | 'na'
) {
	return (
		(db
			.prepare(
				`SELECT id FROM cards WHERE lower(card_number) = ? AND lower(rarity) = ? AND lower(set_id) = ? ` +
					(errata === 'pre'
						? "AND name_en LIKE '%Pre-errata%'"
						: errata === 'post'
							? "AND name_en LIKE '%Post-errata%'"
							: '')
			)
			.pluck()
			.get(card_num.toLowerCase(), rarity.toLowerCase(), set.toLowerCase()) as
			number | undefined) ?? 0
	);
}

function insertOwned(db: DB) {
	type OwnedJson = { id: string; qty?: number; location?: string };
	type Owned = {
		card_id: number;
		is_owned: number; // SQLite has no boolean, better-sqlite3 needs 1/0
		qty: number;
		loc: string;
	};
	if (isEmpty(db, 'card_owned')) {
		// app.json id format: number-rarity-set-v1|v2 (see format.ts), e.g. hbp08-007-sec-hbp08-v1
		const findCardId = db
			.prepare(
				`SELECT id FROM cards
					 WHERE lower(card_number) = ? AND lower(rarity) = ? AND set_id = ?
					   AND (instr(lower(name_en), 'post-errata') > 0) = ?`
			)
			.pluck();

		const data = appData.ownedCards as OwnedJson[];
		const parsed: Owned[] = [];
		for (const d of data) {
			const [prefix, num, rarity, set, ver] = d.id.split('-');
			const cardId = findCardId.get(`${prefix}-${num}`, rarity, set, ver === 'v2' ? 1 : 0) as
				number | undefined;
			if (cardId === undefined) {
				console.warn(`importIfEmpty: no card found for owned id ${d.id}`);
				continue;
			}
			parsed.push({ card_id: cardId, is_owned: 1, qty: d.qty ?? 1, loc: d.location ?? '' });
		}

		insertAll(
			db,
			'INSERT INTO card_owned (card_id, is_owned, qty, loc) VALUES (@card_id, @is_owned, @qty, @loc)',
			parsed
		);
	}
}

export function importIfEmpty(db: DB) {
	type Card = {
		set: string;
		setLabel: string;
		number: string;
		rarity: string;
		name: string;
		nameEn: string;
		talents: string[];
		colors: string[];
		url: string;
		image: string;
		cardType: string;
		officialName: string;
		isReprint: boolean;
	};
	type Set = {
		code: string;
		label: string;
		name: string;
		nameEn: string;
		color: string;
		url: string;
	};
	type SetFile = {
		set: Set;
		cards: Card[];
	};
	type CardColor = {
		id: number;
		color: string;
	};
	// Get all the files in sets
	const files = import.meta.glob<SetFile>('$lib/data/sets/*.json', {
		eager: true,
		import: 'default'
	});

	// Get Data
	const cards = new Map(Object.values(files).map((file) => [file.set.code, file.cards]));
	const talents = metaData.talents;
	const colors = metaData.colors;
	const rarities = metaData.rarities;
	const sets = metaData.sets;

	db.transaction(() => {
		if (isEmpty(db, 'sets')) {
			insertAll(
				db,
				'INSERT INTO sets (id, name_jp, name_en, url) VALUES (@code, @name, @nameEn, @url)',
				sets
			);
		}
		if (isEmpty(db, 'rarities')) {
			insertAll(
				db,
				'INSERT INTO rarities (id, name_en, sort_order) VALUES (@code, @name, @id)',
				rarities
			);
		}
		if (isEmpty(db, 'colors')) {
			insertAll(db, 'INSERT INTO colors (id, sort_order) VALUES (@code, @order)', colors);
		}
		if (isEmpty(db, 'talents')) {
			insertAll(db, 'INSERT INTO talents (id, name_en, name_jp) VALUES (@id, @en, @jp)', talents);
		}
		if (isEmpty(db, 'cards')) {
			const setList = [...cards.keys()];
			for (const setName of setList) {
				const clist = cards.get(setName);
				if (clist) {
					const cardList = clist.map((c: Card) => {
						return { ...c, isReprint: c.isReprint ? 1 : 0 };
					});
					insertAll(
						db,
						'INSERT INTO cards (set_id, rarity, card_number, name_jp, name_en, url_yyt, url_img, card_type, is_reprint) VALUES (@set, @rarity, @number, @name, @nameEn, @url, @image, @cardType, @isReprint)',
						cardList
					);

					// Add Card colors
					const cardColors: CardColor[] = [];
					cardList.forEach((c: Card) => {
						c.colors.forEach((cc) => {
							const id = searchCard(
								db,
								c.number,
								c.rarity,
								c.set,
								c.nameEn.includes('Post-errata')
									? 'post'
									: c.nameEn.includes('Pre-errata')
										? 'pre'
										: 'na'
							);
							if (id !== 0)
								cardColors.push({
									id: id,
									color: cc,
									number: c.number,
									rarity: c.rarity,
									set: c.set
								});
							else {
								console.log(`Fail to to add card color for : ${c.number}`);
							}
						});
					});
					insertAll(
						db,
						'INSERT INTO card_colors (card_id, color_id) VALUES (@id, @color)',
						cardColors
					);
				}
			}
		}
		// IMPORT APP DATA
		insertOwned(db);
	})();
}
