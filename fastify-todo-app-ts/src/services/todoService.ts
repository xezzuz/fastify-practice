import TodoRepository from "../repositories/todoRepository";
import { CreateTodoRequest, Todo, UpdateTodoRequest } from "../types";


class TodoService {
	private todoRepository: TodoRepository;

	constructor() {
		this.todoRepository = new TodoRepository();
	}

	async createTodo(todoData: CreateTodoRequest, user_id: number) : Promise<Todo> {
		return await this.todoRepository.create(todoData, user_id);
	}

	async getTodoById(id: number, user_id: number) : Promise<Todo> {
		if (!await this.todoRepository.exists(id, user_id))
			throw new Error('Todo not found!');
		
		const todo = await this.todoRepository.findById(id, user_id);
		if (!todo)
			throw new Error('Todo not found!');
		
		return todo;
	}
	
	async getAllTodos(user_id: number) : Promise<Todo[]> {
		return await this.todoRepository.findAll(user_id);
	}
	
	async updateTodo(id: number, todoData: UpdateTodoRequest, user_id: number) : Promise<Todo> {
		if (!await this.todoRepository.exists(id, user_id))
			throw new Error('Todo not found!');
		
		if (!todoData.completed && !todoData.description && !todoData.title)
			return await this.todoRepository.findById(id, user_id);
		
		return await this.todoRepository.update(id, user_id, todoData);
	}
	
	async deleteTodo(id: number, user_id: number) : Promise<boolean> {
		if (!await this.todoRepository.exists(id, user_id))
			throw new Error('Todo not found!');
		
		return await this.todoRepository.delete(id, user_id);
	}
}

export default TodoService;