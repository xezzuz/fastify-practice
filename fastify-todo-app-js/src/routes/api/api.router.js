// Router Definition (Callback Style)
function APIRouterCallbackStyle(fastify, options, done) {
	fastify.get('/', async (request, reply) => {
		reply.code(200).send({ message: 'APIRouter /' });
	});

	fastify.get('/v1', APIControllerV1);

	fastify.get('/v2', APIControllerV2);

	done(); // signaling that you have finished plugin setup
}

// Router Definition (Async Style)
async function APIRouterAsyncStyle(fastify, options) {
	fastify.get('/', async (request, reply) => {
		reply.code(200).send({ message: 'APIRouter /' });
	});

	fastify.get('/v1', APIControllerV1);

	fastify.get('/v2', APIControllerV2);

	// auto signal
}

import APIV1Router from './v1/api.v1.router.js';
import APIV2Router from './v2/api.v2.router.js';

// Router Definition
async function APIRouter(fastify) {
	fastify.get('/', async (request, reply) => {
		reply.code(200).send({ message: 'APIRouter /' });
	});

	fastify.register(APIV1Router, { prefix: '/v1' });
	fastify.register(APIV2Router, { prefix: '/v2' });

	// auto signal
}

export default APIRouter;