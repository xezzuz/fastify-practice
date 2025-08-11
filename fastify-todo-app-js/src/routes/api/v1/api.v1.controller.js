function HelloWorld(request, reply) {
	reply.code(200).send({ message: 'V1: Hello World!' });
}

function FooBar(request, reply) {
	reply.code(200).send({ message: 'V1: Foo Bar!' });
}

export { HelloWorld, FooBar };