import express from 'express';
// import sqlite3 from 'sqlite3';
// import path from 'path';
import dotenv from 'dotenv';
import userRouter from './routes/user.routes.js'

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.get('/', (req, res) => {
	res.send(`Hello this is the homepage!`);
});

app.use('/api/', userRouter);

app.listen(PORT, () => {
	console.log(`Server is listening on ${PORT}...`);
});
