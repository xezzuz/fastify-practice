import { db } from "./index";

const MIGRATIONS = [
	{
		id: 1,
		name: 'create-users-table',
		sql: `
			CREATE TABLE IF NOT EXISTS users (
				id INTEGER PRIMARY KEY AUTOINCREMENT,

				username TEXT UNIQUE,
				password TEXT,
				first_name TEXT,
				last_name TEXT,

				created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
				updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
			)
		`
	},
	{
		id: 2,
    	name: 'create_todos_table',
    	sql: `
    		CREATE TABLE IF NOT EXISTS todos (
    			id INTEGER PRIMARY KEY AUTOINCREMENT,

    			title TEXT NOT NULL,
    			description TEXT,
    			completed BOOLEAN DEFAULT FALSE,

    			created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    			updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    			user_id INTEGER NOT NULL,
    			FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
    		)
    	`
	}
];

async function runMigrations() {

	try {

		for (const migration of MIGRATIONS) {
			await db.run(migration.sql);
			console.log(`Completed migration: ${migration.name}`);
		}

		console.log(`Completed all migrations successfully.`);
	} catch (err) {
		await db.close();
		console.log(`Migration failed: ${err}`);
		process.exit(1);
	}
}

export default runMigrations;