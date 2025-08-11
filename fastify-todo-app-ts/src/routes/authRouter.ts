import { FastifyInstance } from "fastify";
import AuthController from "../controllers/authController";
import AuthenticateUser from "../middleware/Authentication";

async function authRouter(fastify: FastifyInstance) {
	const authController: AuthController = new AuthController();

	// AUTH ROUTES
	fastify.post('/signup', authController.SignUpRoute.bind(authController));
	fastify.post('/login', authController.LoginRoute.bind(authController));
	fastify.get('/admin', { preHandler: AuthenticateUser }, (request, reply) => {
		reply.code(200).send('some sensitive data');
	});

	// fastify.decorateRequest('user', null);
}

export default authRouter;