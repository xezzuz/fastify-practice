import db from '../database/database.js';

// SELECT SQL MODELS (GET - READ)
export function getAllUsers() {
	return new Promise((resolve, reject) => {
		db.all(`SELECT * FROM users`, function (err, rows) {
			if (err)
				return reject(err);
			return resolve(rows);
		});
	});
}

export function getUsersByRole(role) {
	return new Promise((resolve, reject) => {
		db.all(`SELECT * FROM users WHERE role = ?`, [role], function (err, rows) {
			if (err)
				return reject(err);
			return resolve(rows);
		});
	});
}

export function getUsersByAccountStatus(status) {
	return new Promise((resolve, reject) => {
		db.all(`SELECT * FROM users WHERE account_status = ?`, [status], function (err, rows) {
			if (err)
				return reject(err);
			return resolve(rows);
		});
	});
}

export function getUserById(userId) {
	return new Promise((resolve, reject) => {
		db.get(`SELECT * FROM users WHERE id = ?`, [userId], function (err, row) {
			if (err)
				return reject(err);
			return resolve(row);
		});
	});
}

export function getUserByUsername(username) {
	return new Promise((resolve, reject) => {
		db.get(`SELECT * FROM users WHERE username = ?`, [username], function (err, row) {
			if (err)
				return reject(err);
			return resolve(row);
		});
	});
}

export function getUserByEmail(email) {
	db.get(`SELECT * FROM users WHERE email = ?`, [email], X);
}

// INSERT/UPDATE/DELETE SQL MODELS (POST - PUT - DELETE)
export function createUser(email, username, hashedPassword, first_name, last_name) {
	return new Promise((resolve, reject) => {
		db.run(`INSERT INTO users (email, username, password, first_name, last_name) 
				VALUES (?, ?, ?, ?, ?)`, 
				[email, username, hashedPassword, first_name, last_name], function (err) {
			if (err)
				return reject(err);
			return resolve({ user_id: this.lastID })
		});
	});
}

// export function updateUser(id, email, username, hashedPassword, first_name, last_name, callback) {
// 	if (email)
// 		db.run(`UPDATE users SET email = ? WHERE id = ?`, [email, id], callback);
// 	if (username)
// 		db.run(`UPDATE users SET username = ? WHERE id = ?`, [username, id], callback);
// 	if (hashedPassword)
// 		db.run(`UPDATE users SET password = ? WHERE id = ?`, [hashedPassword, id], callback);
// 	if (first_name)
// 		db.run(`UPDATE users SET first_name = ? WHERE id = ?`, [first_name, id], callback);
// 	if (last_name)
// 		db.run(`UPDATE users SET last_name = ? WHERE id = ?`, [last_name, id], callback);
// }

export function updateUser(id, new_info) {
	return new Promise((resolve, reject) => {
		if (!id)
			return reject(new Error('User ID is missing!'));
		if (!new_info)
			return reject(new Error('New user info are missing!'));

		const sqlkeys = [];
		const sqlvalues = [];
	
		for (const key in new_info) {
			sqlkeys.push(`${key} = ?`);
			sqlvalues.push(new_info[key]);
		}
	
		if (updates.length === 0) return reject(new Error('Nothing to update!'));
	
		sqlvalues.push(id);
	
		db.run(`UPDATE users SET ${sqlkeys.join(', ')} WHERE id = ?`, sqlvalues, function (err) {
			if (err)
				return reject(err);
			return resolve({ user_id: id });
		});
	});
}

export function deleteUser(id) {
	return new Promise((resolve, reject) => {
		if (!id)
			return reject(new Error('User ID is missing!'));

		db.run(`DELETE FROM users WHERE id = ?`, [id], function (err) {
			if (err)
				return reject(err);
			return resolve({ user_id: id });
		});
	});
}
