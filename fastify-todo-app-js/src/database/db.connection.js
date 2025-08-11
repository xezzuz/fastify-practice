import sqlite3 from 'sqlite3';

function getSQLiteDBInstance(filename) {
	return new Promise((resolve, reject) => {
		const DBInstance = new sqlite3.Database(filename,
		sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
		(err) => {
			if (err)
				return reject(err);
			return resolve(DBInstance);
		});
	});
}

export default getSQLiteDBInstance;