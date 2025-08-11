import initializeApp from "./app";
import { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";


async function main() {
	const fastify: FastifyInstance = await initializeApp();

	fastify.get('/ping', (request: FastifyRequest, reply: FastifyReply) => {
		reply.code(200).send('pong');
	});

	fastify.listen({ host: '127.0.0.1', port: 3000 }, (err: Error | null, address: string) => {
		if (err)
			process.exit(1);
		console.log(`Server is listening on 3000...`);
	});
}

main();