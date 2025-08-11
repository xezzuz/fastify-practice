// API V1 Controller
async function APIControllerV1(request, reply) {
	reply.code(200).send({ message: 'Hello this is APIControllerV1' });
}

// API V2 Controller
async function APIControllerV2(request, reply) {
	reply.code(200).send({ message: 'Hello this is APIControllerV2'});
}

export { APIControllerV1, APIControllerV2 };