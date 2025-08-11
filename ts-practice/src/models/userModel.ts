import { Database } from "sqlite3";

class UserModel {
	private db: Database;

	constructor(db: Database) {
		this.db = db;
	}

	async findAll() {
		return new Promise((resolve, reject) => {
			const sql = `SELECT * FROM users`;
			this.db.all(sql, (err, rows) => {
				if (err) reject(err);
				resolve(rows);
			});
		});
	}

	async findOne(id: number) : Promise<any>;
	async findOne(username: string) : Promise<any>;
	async findOne(value: number | string) {
		return new Promise((resolve, reject) => {
			let sql = `SELECT * FROM users WHERE id = ?`;
			if (typeof(value) == 'string')
				sql = `SELECT * FROM users WHERE username = ?`;

			this.db.get(sql, [value], (err, row) => {
				if (err) reject(err);
				resolve(row);
			});
		});
	}

	async create(username: string, password: string) : Promise<any> {
		return new Promise((resolve, reject) => {
			const sql = `INSERT INTO users (username, password) VALUES (?, ?)`;
			this.db.run(sql, [username, password], function (err) {
				if (err) reject(err);
				resolve({ id: this.lastID, username });
			});
		});
	}

	async update(id: number, username: string) : Promise<any> {
		return new Promise((resolve, reject) => {
			const sql = `UPDATE users SET username = ? WHERE id = ?`;
			this.db.run(sql, [username, id], function (err) {
				if (err) reject(err);
				resolve(this.changes > 0);
			});
		});
	}

	async delete(id: number) : Promise<any> {
		return new Promise((resolve, reject) => {
			const sql = `DELETE FROM users WHERE id = ?`;
			this.db.run(sql, [id], function (err) {
				if (err) reject(err);
				resolve(this.changes > 0);
			});
		});
	}
}

export default UserModel;