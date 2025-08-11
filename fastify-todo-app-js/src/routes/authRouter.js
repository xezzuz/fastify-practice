import UserController from "../controllers/userController.js";

async function authRouter(fastify, options) {
	const userController = new UserController(fastify.db);

	// define routes and link them to controllers
	fastify.post('/register', userController.Register.bind(userController));
	fastify.post('/login', userController.Login.bind(userController));
}

export default authRouter;