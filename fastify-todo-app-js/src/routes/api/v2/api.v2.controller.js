function HelloWorld(request, reply) {
	reply.code(200).send({ message: 'V2: Hello World!' });
}

function FooBar(request, reply) {
	reply.code(200).send({ message: 'V2: Foo Bar!' });
}

export { HelloWorld, FooBar };