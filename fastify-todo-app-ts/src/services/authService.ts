import UserRepository from "../repositories/userRepository";
import { CreateUserRequest, LoginRequest, User, UserPayload } from "../types";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

class AuthService {
	private userRepository: UserRepository;

	constructor() {
		this.userRepository = new UserRepository();
	}

	async register(userData: CreateUserRequest) : Promise<{ user: Omit<User, 'password'> }> {
		const { username, password } = userData;

		const isRegistered = await this.userRepository.exists(username);
		if (isRegistered)
			throw new Error('Username already taken!');

		const hashedPassword = await bcrypt.hash(password, 12);

		const createdUser = await this.userRepository.create({ username, password: hashedPassword });

		const { password: _, ...userWithoutPassword } = createdUser;

		return { user: userWithoutPassword};
	}

	async login(userData: LoginRequest) : Promise<{ user: Omit<User, 'password'>, token: string }> {
		const { username, password } = userData;

		const isRegistered = await this.userRepository.exists(username);
		if (!isRegistered)
			throw new Error('Invalid Credentials!');

		const existingUser = await this.userRepository.findByUsername(username);

		const isValidPassword = await bcrypt.compare(password, existingUser.password);
		if (!isValidPassword)
			throw new Error('Invalid Credentials!');

		const userPayload: UserPayload = {
			id: existingUser.id,
			username: existingUser.username
		}

		const accessToken = jwt.sign(userPayload, 'jwt-secret');

		const { password: _, ...userWithoutPassword} = existingUser;

		return { user: userWithoutPassword, token: accessToken };
	}

}

export default AuthService;