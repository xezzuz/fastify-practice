import sqlite3 from 'sqlite3';

// CREATE USERS TABLE
async function createUsersTable(db) {
	return new Promise((resolve, reject) => {
		db.run(`
			CREATE TABLE IF NOT EXISTS users (
				id INTEGER PRIMARY KEY AUTOINCREMENT,
	
				username TEXT UNIQUE,
				password TEXT
			)
		`, 
		(err) => {
			if (err)
				return reject(err);
			resolve(db);
		});
	});
}

// CREATE TODO TABLE
async function createTodoTable(db) {
	return new Promise((resolve, reject) => {
		db.run(`
		CREATE TABLE IF NOT EXISTS todos (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			title TEXT,
			completed BOOLEAN DEFAULT false,

			user_id INTEGER,
			FOREIGN KEY (user_id) REFERENCES users(id)
		)
		`,
		(err) => {
			if (err)
				return reject(err);
			resolve(db);
		});
	});
}

export {
			createUsersTable,
			createTodoTable
	   };