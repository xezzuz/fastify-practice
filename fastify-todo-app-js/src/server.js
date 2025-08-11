import buildApp from "./app.js";

async function main() {
	const fastify = await buildApp();

	fastify.get('/', (request, reply) => 'pong');

	fastify.listen({ host: 'localhost', port: 3000}, (err) => {
		if (err) {
			console.log(`❌ ERROR STARTING SERVER...`);
			process.exit(1);
		}
		console.log(`🔄 Server is listening on ${3000}...`);
	});
}

main();