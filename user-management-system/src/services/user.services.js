import bcrypt from 'bcrypt';
import * as userModels from '../models/user.models.js';

export async function registerUser(data) {
	const username = data.username;
	const password = data.password;

	if (!username)
		throw new Error('400 | Username is missing!');
	if (!password)
		throw new Error('400 | Password is missing!');

	const userExists = await userModels.getUserByUsername(username);
	if (userExists)
		throw new Error('400 | Username already taken!');

	const hashedPassword = await bcrypt.hash(password, 10);
	if (!hashedPassword)
		throw new Error('500 | Something went wrong!');

	const userId = await userModels.createUser(username, password);
	if (!userId)
		throw new Error('500 | Something went wrong!');

	return { id: userId, username: username };
}

export async function loginUser(data) {
	const username = data.username;
	const password = data.password;

	if (!username)
		throw new Error('400 | Username is missing!');
	if (!password)
		throw new Error('400 | Password is missing!');

	const userInfo = await userModels.getUserByUsername(username);
	if (!userInfo)
		throw new Error('400 | User not found!');

	const isValidPassword = await bcrypt.compare(password, userInfo.password);
	if (!isValidPassword)
		throw new Error('400 | Invalid password!');

	return { user_id: userInfo.id };
}
