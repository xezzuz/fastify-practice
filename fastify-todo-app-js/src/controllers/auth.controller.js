import authService from '../services/auth.service.js';

const authController = (db) => ({

	async register(request, reply) {
		const { username, password } = request.body;
	
		console.log(request.server.db);
		try {
			const newUser = await authService(db).register(username, password);
			reply.code(201).send({ user: newUser });
		} catch (err) {
			reply.code(400).send({ error: err.message });
		}
	},
	
	async login(request, reply) {
		const { username, password } = request.body;

		try {
			const { user, token } = await authService(db).login(username, password);
			reply.code(200).send({ user, token  });
		} catch (err) {
			reply.code(401).send({ error: err.message });
		}
	}

});

export default authController;