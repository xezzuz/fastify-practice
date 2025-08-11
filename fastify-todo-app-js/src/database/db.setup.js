import fp from 'fastify-plugin';
import getSQLiteDBInstance from './db.connection.js';
import { createTodoTable, createUsersTable } from './db.create.tables.js';

async function setupSQLiteDB(fastify, options) {
	let db;
	const filename = 'database/database.db';

	// CONNECT TO DB
	console.log(`🔄 INTIATING CONNECTION TO DATABASE...`);
	try {
		db = await getSQLiteDBInstance(filename);
	} catch (error) {
		console.log(`❌ ERROR CONNECTING TO DATABASE`);
		throw error;
	}
	console.log(`✅ SUCCESS CONNECTING TO DATABASE...`);

	
	// CREATE USER TABLES
	console.log(`🔄 CREATING USERS TABLE...`);
	try {
		await createUsersTable(db);
	} catch (error) {
		console.log(`❌ ERROR CREATING USERS TABLE...`);
		throw error;
	}
	console.log(`✅ SUCCESS CREATING USERS TABLE...`);
	
	// CREATE TODO TABLES
	console.log(`🔄 CREATING TODO TABLE...`);
	try {
		await createTodoTable(db);
	} catch (error) {
		console.log(`❌ ERROR CREATING TODO TABLE...`);
		throw error;
	}
	console.log(`✅ SUCCESS CREATING TODO TABLE...`);
	
	fastify.decorate('db', db);
	// done();
	return db;
}

export default fp(setupSQLiteDB);