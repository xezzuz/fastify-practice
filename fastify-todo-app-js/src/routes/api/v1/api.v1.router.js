import * as APIV1Controllers from './api.v1.controller.js';

async function APIV1Router(fastify) {
	fastify.get('/helloworld', APIV1Controllers.HelloWorld);
	fastify.get('/foobar', APIV1Controllers.FooBar);
}

export default APIV1Router;