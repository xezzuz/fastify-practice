import { FastifyReply, FastifyRequest } from "fastify";
import TodoService from "../services/todoService";
import { CreateTodoRequestBody, RequestParamsID, UpdateTodoRequestBody } from "../routes/todoRouter";
import { CreateTodoRequest, UpdateTodoRequest } from "../types";

class TodoController {
	private todoService: TodoService;

	constructor() {
		this.todoService = new TodoService();
	}

	async getAll(request: FastifyRequest, reply: FastifyReply) {
		try {
			const todos = await this.todoService.getAllTodos(request.user?.id || 0);

			reply.code(200).send({ success: true, data: todos });
		} catch (err: any) {
			reply.code(400).send({ success: false, error: err.message });
		}
	}
	
	async getOne(request: FastifyRequest<{ Params: RequestParamsID }>, reply: FastifyReply) {
		const id: number = parseInt(request.params.id);
		const user_id: number = request.user!.id;
		
		try {
			const todo = await this.todoService.getTodoById(id, user_id);

			reply.code(200).send({ success: true, data: todo });
		} catch (err: any) {
			reply.code(400).send({ success: false, error: err.message });
		}
	}
	
	async postOne(request: FastifyRequest<{ Body: CreateTodoRequestBody }>, reply: FastifyReply) {
		const { title, description } = request.body;
		const user_id = request.user!.id;
		
		const todoData: CreateTodoRequest = { title };
		
		if (description !== undefined)
			todoData.description = description;
		
		try {
			const todo = await this.todoService.createTodo(todoData, user_id);
			
			reply.code(200).send({ success: true, data: todo });
		} catch (err: any) {
			console.log(err);
			reply.code(400).send({ success: false, error: err.message });
		}
	}
	
	async patchOne(request: FastifyRequest<{ Body: UpdateTodoRequestBody, Params: RequestParamsID }>, reply: FastifyReply) {
		const id: number = parseInt(request.params.id);
		const user_id: number = request.user!.id;
		const { title, description, completed } = request.body;
		const todoData: UpdateTodoRequest = {};
		
		if (title !== undefined)
			todoData.title = title;
		if (description !== undefined)
			todoData.description = description;
		if (completed !== undefined)
			todoData.completed = completed;
		
		try {
			const todo = await this.todoService.updateTodo(id, todoData, user_id);
			
			reply.code(200).send({ success: true, data: todo });
		} catch (err: any) {
			reply.code(400).send({ success: false, error: err.message });
		}
		
	}
	
	async deleteOne(request: FastifyRequest<{ Params: RequestParamsID }>, reply: FastifyReply) {
		const id: number = parseInt(request.params.id);
		const user_id: number = request.user!.id;
		
		try {
			const todo = await this.todoService.deleteTodo(id, user_id);
			
			reply.code(200).send({ success: true, data: todo });
		} catch (err: any) {
			reply.code(400).send({ success: false, error: err.message });
		}
	}
}

export default TodoController;