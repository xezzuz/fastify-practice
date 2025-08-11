import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('../database.db', 
			sqlite3.OPEN_CREATE | sqlite3.OPEN_READWRITE,
		(err) => {
			if (err)
				return console.log(`Error connecting to SQLite Database! | ${err.message}`);
			return console.log('Connected to SQLite Database!');
		}
	);

db.serialize(() => {
	db.run(`
		CREATE TABLE IF NOT EXISTS users (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			username TEXT UNIQUE NOT NULL,
			email TEXT UNIQUE NOT NULL,
			password TEXT NOT NULL,
			first_name TEXT NOT NULL,
			last_name TEXT NOT NULL,
			created_at TEXT DEFAULT (datetime('now')),
			updated_at TEXT DEFAULT (datetime('now')),
			last_login TEXT DEFAULT (datetime('now')),
			account_status TEXT DEFAULT 'active',
			email_verified INTEGER DEFAULT 0,
			role TEXT DEFAULT 'user'
		);
	`, 
	(err) => {
		if (err)
			return console.log(`Error creating users table! | ${err.message}`);
		return console.log('Successfully created users table!');
	});
});

export default db;