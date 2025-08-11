import { FastifyInstance } from "fastify";
import TodoController from "../controllers/todoController";
import { CreateTodoRequest, UpdateTodoRequest } from "../types";
import AuthenticateUser from "../middleware/Authentication";

export interface RequestParamsID {
	id: string
}

export type CreateTodoRequestBody = CreateTodoRequest;
export type UpdateTodoRequestBody = UpdateTodoRequest;

async function todoRouter(fastify: FastifyInstance) {
	const todoController: TodoController = new TodoController();

	fastify.get('/', { preHandler: [AuthenticateUser] }, todoController.getAll.bind(todoController));
	fastify.get<{ Params: RequestParamsID }>('/:id', { preHandler: [AuthenticateUser] }, todoController.getOne.bind(todoController));
	fastify.post<{ Body: CreateTodoRequestBody }>('/', { preHandler: [AuthenticateUser] }, todoController.postOne.bind(todoController));
	fastify.patch<{ Body: UpdateTodoRequestBody, Params: RequestParamsID }>('/:id', { preHandler: [AuthenticateUser] }, todoController.patchOne.bind(todoController));
	fastify.delete<{ Params: RequestParamsID }>('/:id', { preHandler: [AuthenticateUser] }, todoController.deleteOne.bind(todoController));

	// fastify.addHook('preHandler', function (req, reply, done) {
	// 	console.log(`zbi kbir`);
	// 	done();
	// });
}

export default todoRouter;