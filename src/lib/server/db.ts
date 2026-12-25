import Database from 'better-sqlite3';
import { tableExists, createTable, createIndexing } from './table';
import { TABLENAMES } from './table';

// Auto creates datafile if it doesnt exist. this probably means root folder data not the src folder data.
const db = new Database('data/data.sqlite');

// Settings
db.pragma('journal_mode = WAL'); // Allow changes to be cached and only written to file after awhile.
db.pragma('foreign_keys = ON'); // Without this you could say, add a card to a deck that doesn't exist. This one has to be set for every connection.
db.pragma('busy_timeout = 5000'); // If database is locked by another write, wait up to 5 seconds instead of falling immediately.
db.pragma('synchronous = NORMAL'); // writes to disk less often. Its safe with WAL. A sudden power loss can lose the last few weites but never corrupts the file.

console.log('Initializing Database ...');
const tableNums = db
	.prepare("SELECT COUNT(*) AS tables FROM sqlite_master WHERE type = 'table'")
	.get();
console.log('\tNumber of tables in sqlite: ' + JSON.stringify(tableNums));

// Order of creation doesnt matter since sqlite doesnt check
TABLENAMES.forEach((t) => {
	if (tableExists(t, db)) {
		console.log(`\t${t} exists.`);
		return;
	} else {
		console.log(`\t${t} was not created. Creating table ...`);
		createTable(t, db);

		// Create Table Indexing
		createIndexing(t, db);
	}
});

console.log(`Initialize Database Complete.`);

export default db;
