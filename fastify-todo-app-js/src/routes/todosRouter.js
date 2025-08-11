import TodosController from '../controllers/todosController.js';

async function todosRouter(fastify, options) {
	const todosController = new TodosController(fastify.db);

	// GET ALL TODOS
	fastify.get('/', todosController.getAll.bind(todosController));
	
	// GET TODO BY ID
	fastify.get('/:id', todosController.getOne.bind(todosController));
	
	// POST TODO
	fastify.post('/', todosController.postOne.bind(todosController));
	
	// PUT TODO
	fastify.put('/:id', todosController.putOne.bind(todosController));
	
	// DELETE TODO
	fastify.delete('/:id', todosController.deleteOne.bind(todosController));
}

export default todosRouter;