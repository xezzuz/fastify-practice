import { FastifyInstance } from "fastify";
import UserController from "../controllers/userController";

async function authRouter(fastify: FastifyInstance) {
	const userController:  UserController = new UserController(fastify.db);

	// AUTH ROUTES
	fastify.post('/signup', userController.SignUp.bind(userController));
	fastify.post('/login', userController.Login.bind(userController));
}

export default authRouter;