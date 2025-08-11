import userModel from '../models/user.model.js';

const authService = (db) => ({
		async register(username, password) {
			if (!username)
				throw new Error('Missing username!');
			if (!password)
				throw new Error('Missing password!');

			const existingUser = await userModel(db).getUserByUsername(username);
			if (existingUser)
				throw new Error('Username already taken!');

			const newUser = await userModel(db).insertUser(username, password);

			return newUser;
		},

		async login(username, password) {

		}
});

export default authService;