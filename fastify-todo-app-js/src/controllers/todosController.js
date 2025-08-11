import TodosModel from '../models/todosModel.js';
import jwt from 'jsonwebtoken';

class TodosController {
	constructor (db) {
		this.todosModel = new TodosModel(db);
	}

	async getAll(request, reply) {
		let payload;

		try {
			const token = request.headers.authorization.split(' ')[1];
			if (!token)
				throw new Error('Unauthorized!');

			payload = await jwt.verify(token, 'jwt-secret');
		} catch (err) {
			reply.code(500).send({ error: err.message });
		}

		try {
			const rows = await this.todosModel.findAll(payload.user_id);

			reply.code(200).send(rows);
		} catch (err) {
			reply.code(500).send({ error: err.message });
		}
	}

	async getOne(request, reply) {
		const id = parseInt(request.params.id);

		let payload;

		try {
			const token = request.headers.authorization.split(' ')[1];
			if (!token)
				throw new Error('Unauthorized!');

			payload = await jwt.verify(token, 'jwt-secret');
		} catch (err) {
			reply.code(500).send({ error: err.message });
		}

		try {
			const row = await this.todosModel.findOne(id);
			if (row.user_id !== payload.user_id)
				throw new Error('Forbidden');

			reply.code(200).send(row);
		} catch (err) {
			reply.code(500).send({ error: err.message });
		}
	}
	
	async postOne(request, reply) {
		const { title } = request.body;

		let payload;

		try {
			const token = request.headers.authorization.split(' ')[1];
			if (!token)
				throw new Error('Unauthorized!');

			payload = await jwt.verify(token, 'jwt-secret');
		} catch (err) {
			reply.code(500).send({ error: err.message });
		}
		
		try {
			const createdTodoID = await this.todosModel.create(title, payload.user_id);
			
			reply.code(200).send(createdTodoID);
		} catch (err) {
			reply.code(500).send({ error: err.message });
		}
	}

	async putOne(request, reply) {
		const id = parseInt(request.params.id);
		const { title , completed } = request.body;

		let payload;

		try {
			const token = request.headers.authorization.split(' ')[1];
			if (!token)
				throw new Error('Unauthorized!');

			payload = await jwt.verify(token, 'jwt-secret');
		} catch (err) {
			reply.code(500).send({ error: err.message });
		}

		try {
			const row = await this.todosModel.findOne(id);

			if (row.user_id !== payload.user_id)
				throw new Error('Forbidden');

			const changes = await this.todosModel.update(id, title, completed);

			if (!changes)
				throw new Error('Todo not found!');
			reply.code(200).send({ id });
		} catch (err) {
			reply.code(500).send({ error: err.message });
		}
	}

	async deleteOne(request, reply) {
		const id = parseInt(request.params.id);
		
		let payload;

		try {
			const token = request.headers.authorization.split(' ')[1];
			if (!token)
				throw new Error('Unauthorized!');

			payload = await jwt.verify(token, 'jwt-secret');
		} catch (err) {
			reply.code(500).send({ error: err.message });
		}

		try {
			const row = await this.todosModel.findOne(id);

			if (row.user_id !== payload.user_id)
				throw new Error('Forbidden');

			const changes = await this.todosModel.delete(id);

			if (!changes)
				throw new Error('Todo not found!');
			reply.code(200).send({ id });
		} catch (err) {
			reply.code(500).send({ error: err.message });
		}
	}
}

export default TodosController;