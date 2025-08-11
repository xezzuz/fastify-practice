import sqlite3 from 'sqlite3';
import { FastifyInstance } from 'fastify';
import fastifyPlugin from 'fastify-plugin';
import getDBInstance from './getDBInstance';
import { createTodosTable, createUsersTable } from './createTables';

async function SQLitePlugin(fastify: FastifyInstance) {
	let db: sqlite3.Database;

	// CONNECT TO DATABASE
	try {
		console.log(`🔄 INTIATING CONNECTION TO DATABASE...`);
		db = await getDBInstance();
		console.log(`✅ SUCCESS CONNECTING TO DATABASE...`);
	} catch (err) {
		console.log(`❌ ERROR CONNECTING TO DATABASE`);
		console.log(err);
		throw err;
	}

	// CREATE USERS TABLE
	try {
		await createUsersTable(db);
		console.log(`✅ SUCCESS CREATING USERS TABLE...`);
	} catch (err) {
		console.log(`❌ ERROR CREATING USERS TABLE...`);
		console.log(err);
		throw err;
	}
	
	// CREATE TODOS TABLE
	try {
		await createTodosTable(db);
		console.log(`✅ SUCCESS CREATING TODOS TABLE...`);
	} catch (err) {
		console.log(`❌ ERROR CREATING TODOS TABLE...`);
		console.log(err);
		throw err;
	}

	fastify.decorate('db', db);
}

export default fastifyPlugin(SQLitePlugin);