class todosModel {
	constructor (db) {
		this.db = db;
	}

	async findAll(user_id) {
		return new Promise((resolve, reject) => {
			const sql = `SELECT * FROM todos WHERE user_id = ?`;
			this.db.all(sql, [user_id], (err, rows) => {
				if (err)
					reject(err);
				resolve(rows);
			});
		});
	}

	async findOne(id) {
		return new Promise((resolve, reject) => {
			const sql = `SELECT * FROM todos WHERE id = ?`;
			this.db.get(sql, [id], (err, row) => {
				if (err)
					reject(err);
				console.log(`row = ${row}`);
				resolve(row);
			});
		});
	}
	
	async create(title, user_id) {
		return new Promise((resolve, reject) => {
			const sql = `INSERT INTO todos (title, user_id, completed) VALUES (?, ?, ?)`;
			this.db.run(sql, [title, user_id, false], function (err) {
				if (err)
					reject(err);
				resolve({ id: this.lastID });
			});
		});
	}
	
	async update(id, title, completed) {
		return new Promise((resolve, reject) => {
			const sql = `UPDATE todos SET completed = ?, title = ? WHERE id = ?`;
			this.db.run(sql, [completed, title, id], function (err) {
				if (err)
					reject(err);
				resolve(this.changes > 0);
			});
		});
	}
	
	async delete(id) {
		return new Promise((resolve, reject) => {
		const sql = `DELETE FROM todos WHERE id = ?`;
			this.db.run(sql, [id], function (err) {
				if (err)
					reject(err);
				resolve(this.changes > 0);
			});
		});
	}
}

export default todosModel;