import { rejects } from 'assert';
import sqlite3, { Database, OPEN_CREATE, OPEN_READWRITE } from 'sqlite3';

function getDBInstance(): Promise<sqlite3.Database> {
	const filename: string = './src/database/database.db';
	return new Promise<sqlite3.Database>((resolve, reject) => {
		const DBInstance: sqlite3.Database = new sqlite3.Database(filename, 
			sqlite3.OPEN_CREATE | sqlite3.OPEN_READWRITE, (err: Error | null) => {
				if (err) reject(err);
				resolve(DBInstance);
			}
		);
	});
}

export default getDBInstance;