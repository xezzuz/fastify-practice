class UserModel {
	constructor(db) {
		this.db = db;
	}

	async initDatabase() {
		// i'll implement this later, cuz i don't need it rn
	}

	async getAllUsers() {
		return new Promise((resolve, reject) => {
			const sql = `SELECT * FROM users`;
			this.db.all(sql, (err, rows) => {
				if (err) reject(err);
				resolve(rows);
			});
		});
	}

	async getUserById(id) {
		return new Promise((resolve, reject) => {
			const sql = `SELECT * FROM users WHERE id = ?`;
			this.db.get(sql, [id], (err, row) => {
				if (err) reject(err);
				resolve(row);
			});
		});
	}

	async getUserByUsername(username) {
		return new Promise((resolve, reject) => {
			const sql = `SELECT * FROM users WHERE username = ?`;
			this.db.get(sql, [username], (err, row) => {
				if (err) reject(err);
				resolve(row);
			});
		});
	}

	async createUser(username, password) {
		return new Promise((resolve, reject) => {
			const sql = `INSERT INTO users (username, password) VALUES (?, ?)`;
			this.db.run(sql, [username, password], function (err) {
				if (err) reject(err);
				resolve({ id: this.lastID, username });
			});
		});
	}

	async updateUser(id, username) {
		return new Promise((resolve, reject) => {
			const sql = `UPDATE users SET username = ? WHERE id = ?`;
			this.db.run(sql, [username, id], function (err) {
				if (err) reject(err);
				resolve(this.changes > 0);
			});
		});
	}

	async deleteUser(id) {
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