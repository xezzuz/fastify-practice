import Fastify from 'fastify';
import { FastifyInstance } from 'fastify';
import SQLitePlugin from './database/SQLitePlugin';
import { Database } from 'sqlite3';
import authRouter from './routes/authRouter';

declare module 'fastify' {
	interface FastifyInstance {
		db: Database;
	}
}

function buildApp(): FastifyInstance {
	const fastify: FastifyInstance = Fastify();

	// REGISTER DATABASE PLUGIN
	fastify.register(SQLitePlugin);

	// REGISTER AUTH PLUGIN
	fastify.register(authRouter, { prefix: '/api/auth' });

	// REGISTER TODO PLUGIN

	return fastify;
}

export default buildApp;