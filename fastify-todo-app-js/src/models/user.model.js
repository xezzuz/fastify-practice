
const userModel = (db) => ({

	async getAllUsers() {
		const sql = `SELECT * FROM users`;
	
		return new Promise((resolve, reject) => {
			db.all(sql, (err, rows) => {
				if (err)
					return reject(err);
				resolve(rows);
			});
		});
	},
	
	async getUserById(id) {
		const sql = `SELECT * FROM users WHERE id = ?`;
		
		return new Promise((resolve, reject) => {
			db.get(sql, [id], (err, row) => {
				if (err)
					return reject(err);
				resolve(row);
			});
		});
	},
	
	async getUserByUsername(username) {
		const sql = `SELECT * FROM users WHERE username = ?`;
	
		console.log(`getuserbyusername`);
		console.log(db);
		return new Promise((resolve, reject) => {
			db.get(sql, [username], (err, row) => {
				if (err)
					return reject(err);
				resolve(row);
			});
		});
	},
	
	async insertUser(username, hashedPassword) {
		const sql = `INSERT INTO users (username, password) VALUES (?, ?)`;
	
		return new Promise((resolve, reject) => {
			db.run(sql, [username, hashedPassword], function (err) {
				if (err)
					return reject(err);
				return resolve({ id: this.lastID, username});
			});
		});
	},
	
	async updateUser(id, newUsername) {
		const sql = `UPDATE users SET username = ? WHERE id = ?`;
	
		return new Promise((resolve, reject) => {
			db.run(sql, [newUsername, id], function (err) {
				if (err)
					return reject(err);
				resolve(this.changes > 0);
			});
		});
	},
	
	async deleteUser(id) {
		const sql = `DELETE FROM users WHERE id = ?`;
	
		return new Promise((resolve, reject) => {
			db.run(sql, [id], function (err) {
				if (err)
					return reject(err);
				resolve(this.changes > 0);
			});
		});
	},

});

export default userModel;