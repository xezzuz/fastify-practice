import Fastify from 'fastify';
import setupSQLiteDB from './database/db.setup.js';
import authRouter from './routes/authRouter.js'
import todosRouter from './routes/todosRouter.js';


async function buildApp() {
	// console.log(`building app`);
	const fastify = Fastify();

	// register plugins
	// console.log(`registering db`);
	await fastify.register(setupSQLiteDB);
	// console.log(`done`);
	
	// register routes
	// console.log(`registering routes`);
	await fastify.register(authRouter, { prefix: '/api/auth' });
	// console.log(`done`);
	// await fastify.register(todoRouter);

	await fastify.register(todosRouter, { prefix: '/api/todos' });

	// console.log(`app is ready`);
	return fastify;
}

export default buildApp;