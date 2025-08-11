import { Database } from "sqlite3";
import UserModel from "../models/userModel";
import { FastifyReply, FastifyRequest } from "fastify";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


class UserController {
	private userModel: UserModel;
	private db: Database;

	constructor(db: Database) {
		this.db = db;
		this.userModel = new UserModel(this.db);
	}

	async SignUp(request: FastifyRequest, reply: FastifyReply) {
		try {
			const { username, password } = request.body as { username: string, password: string };

			if (!username || !password)
				throw new Error('Username and password are required!');

			const existingUser: {} | undefined = await this.userModel.findOne(username);
			if (existingUser)
				throw new Error('Username already exists!');

			const hashedPassword: string = await bcrypt.hash(password, 13);
			const newUser : { id: number } = await this.userModel.create(username, hashedPassword);

			reply.code(201).send({ id: newUser.id });

		} catch (err: Error | unknown) {
			let message: string = 'Something Went Wrong!';

			if (err instanceof Error)
				message = err.message;

			if (
				message.includes('required') || 
				message.includes('Invalid') || 
				message.includes('already exists')
			   ) {
				reply.code(400).send({ error: message });
			} else {
				reply.code(500).send({ error: message });
			}
		}
	}

	async Login(request: FastifyRequest, reply: FastifyReply) {
		try {
			const { username, password } = request.body as { username: string, password: string };

			if (!username || !password)
				throw new Error('Username and password are required!');

			const existingUser: { password: string } | undefined = await this.userModel.findOne(username);
			if (!existingUser)
				throw new Error('Invalid Credentials!');
			
			const isMatch: boolean = await bcrypt.compare(password, existingUser.password);
			if (!isMatch)
				throw new Error('Invalid Credentials!');

			const token: string = jwt.sign(existingUser, 'jwt-secret');

			reply.code(200).send({ token: token });
		} catch (err: Error | unknown) {
			let message: string = 'Something Went Wrong!';

			if (err instanceof Error)
				message = err.message;

			if (
				message.includes('required') || 
				message.includes('Invalid') || 
				message.includes('already exists')
			   ) {
				reply.code(400).send({ error: message });
			} else {
				reply.code(500).send({ error: message });
			}
		}
	}
}

export default UserController;