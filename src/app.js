import express, { Router } from 'express';
import cors from 'cors';
import router from './routes/taskRoutes.js';
import userRouter from './routes/userRoutes.js';

const app =  express();
app.use(cors());
app.use(express.json());

app.use('/api',userRouter);

app.use('/api/',router);
export default app;
