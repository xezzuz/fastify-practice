import { FastifyReply, FastifyRequest } from "fastify";
import AuthService from "../services/authService";
import { CreateUserRequest, LoginRequest } from "../types";


class AuthController {
	private authService: AuthService;

	constructor() {
		this.authService = new AuthService();
	}

	async SignUpRoute(request: FastifyRequest, reply: FastifyReply) {
		try {
			const userData = request.body as CreateUserRequest;

			const createdUser = await this.authService.register(userData);

			reply.code(201).send({ success: true, data: createdUser});
		} catch (err: any) {
			reply.code(400).send({ success: false, error: err.message });
		}
	}
	
	async LoginRoute(request: FastifyRequest, reply: FastifyReply) {
		try {
			const userData = request.body as LoginRequest;
			
			const userAndToken = await this.authService.login(userData);

			reply.code(200).send({ success: true, data: userAndToken });
		} catch (err: any) {
			reply.code(401).send({ success: false, error: err.message });
		}
	}
}

export default AuthController;