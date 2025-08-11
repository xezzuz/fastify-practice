import express from 'express';
import * as userController from '../controllers/user.controllers.js';

const router = express.Router();

router.get('/users', userController.getAllUsers);
router.get('/users/:id', userController.getUserById);
router.get('/users/:username', userController.getUserByUsername);

router.post('/register', userController.register);
router.post('/login', userController.login);

export default router;