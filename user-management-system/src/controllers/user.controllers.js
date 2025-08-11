import * as userService from '../services/user.services.js';

export async function register(req, res) {
	try {
		const result = await userService.registerUser(req.body);
		res.status(201).json(result);
	} catch (err) {
		res.status(400).json({ error: err.message });
	}
}

export async function login(req, res) {
	try {
		const result = await userService.loginUser(req.body);
		res.status(200).json(result);
	} catch (err) {
		res.status(401).json({ error: err.message });
	}
}

export async function getAllUsers(req, res) {
	try {
		const result = userService.getAllUsers();
		res.status(200).json(result);
	} catch (err) {
		res.status(404).json({ error: err.message });
	}
}

export async function getUserById(req, res) {
	try {
		const result = userService.getUserById(req.params.id);
		res.status(200).json(result);
	} catch (err) {
		res.status(404).json({ error: err.message });
	}
}

export async function getUserByUsername(req, res) {
	try {
		const result = userService.getUserByUsername(req.params.username);
		res.status(200).json(result);
	} catch (err) {
		res.status(404).json({ error: err.message });
	}
}
