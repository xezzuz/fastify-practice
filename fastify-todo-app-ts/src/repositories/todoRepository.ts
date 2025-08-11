import { db } from "../database";
import { CreateTodoRequest, Todo, UpdateTodoRequest } from "../types";

class TodoRepository {
	async create(todoData: CreateTodoRequest, user_id: number) : Promise<Todo> {
		const { title, description } = todoData;

		const runResult = await db.run(
			`INSERT INTO todos (title, description, completed, user_id) VALUES (?, ?, ?, ?)`,
			[title, description || null, false, user_id]
		);

		const createdTodo = await db.get<Todo>(
			`SELECT id, title, description, completed, user_id, created_at, updated_at FROM todos WHERE id = ?`,
			[runResult.lastID]
		);
		
		return createdTodo;
	}
	
	async findById(id: number, user_id: number) : Promise<Todo> {
		const getResult = await db.get<Todo>(
			`SELECT id, title, description, completed, user_id, created_at, updated_at FROM todos WHERE id = ? AND user_id = ?`,
			[id, user_id]
		);

		return getResult;
	}

	async findAll(user_id: number) : Promise<Todo[]> {
		const allResult = await db.all<Todo>(
			`SELECT * FROM todos WHERE user_id = ?`,
			[user_id]
		);

		return allResult;
	}

	async update(id: number, user_id: number, updates: UpdateTodoRequest) : Promise<Todo> {
		const keys = [];
		const values = [];

		if (updates.title) {
			keys.push('title = ?');
			values.push(updates.title);
		}
		if (updates.description) {
			keys.push('description = ?');
			values.push(updates.description);
		}
		if (updates.completed) {
			keys.push('completed = ?');
			values.push(updates.completed);
		}

		keys.push('updated_at = CURRENT_TIMESTAMP');
		values.push(id);
		values.push(user_id);

		const runResult = await db.run(
			`UPDATE todos SET ${keys.join(', ')} WHERE id = ? AND user_id = ?`,
			values
		);

		return this.findById(id, user_id);
	}

	async delete(id: number, user_id: number) : Promise<boolean> {
		const runResult = await db.run(
			`DELETE FROM todos WHERE id = ? AND user_id = ?`,
			[id, user_id]
		);

		return runResult.changes > 0;
	}

	async exists(id: number, user_id: number) : Promise<boolean> {
		const findResult = await this.findById(id, user_id);

		if (findResult)
			return true;
		return false;
	}
}

export default TodoRepository;