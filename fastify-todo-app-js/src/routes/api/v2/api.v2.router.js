import * as APIV2Controllers from './api.v2.controller.js';

async function APIV2Router(fastify) {
	fastify.get('/helloworld', APIV2Controllers.HelloWorld);
	fastify.get('/foobar', APIV2Controllers.FooBar);
}

export default APIV2Router;