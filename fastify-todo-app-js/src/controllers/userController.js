// import UserService from '../services/userService.js';
import UserModel from '../models/userModel.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

class UserController {
	constructor(db) {
		// this.userService = UserService(db);
		this.userModel = new UserModel(db);
	}

	async Register(request, reply) {
		try {
			const { username, password } = request.body;
	
			if (!username || !password)
				throw new Error('Username and password are required!');
			
			const existingUser = await this.userModel.getUserByUsername(username);
			if (existingUser)
				throw new Error('Username already exists!');

			const hashedPassword = await bcrypt.hash(password, 10);
			const newUser = await this.userModel.createUser(username, hashedPassword);

			reply.code(201).send({ id: newUser.id });
			
		} catch (err) {
			if (err.message.includes('required') || err.message.includes('Invalid') || err.message.includes('already exists')) {
				reply.code(400).send({ error: err.message });
			} else {
				reply.code(500).send({ error: err.message });
			}
		}
	}
	
	async Login(request, reply) {
		try {
			const { username, password } = request.body;
			
			if (!username || !password)
				throw new Error('Username and password are required!');
			
			const existingUser = await this.userModel.getUserByUsername(username);
			if (!existingUser)
				throw new Error('Invalid Credentials!');
			
			const isMatch = await bcrypt.compare(password, existingUser.password);

			if (!isMatch)
				throw new Error('Invalid Credentials!');

			const token = jwt.sign({ user_id: existingUser.id }, 'jwt-secret');

			reply.code(200).send({ token });

		} catch (err) {
			if (err.message.includes('required') || err.message.includes('Invalid')) {
				reply.code(400).send({ error: err.message });
			} else {
				reply.code(500).send({ error: err.message });
			}
		}
	}
}

export default UserController;