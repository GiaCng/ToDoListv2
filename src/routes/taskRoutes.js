import express from 'express';
import { Router } from 'express';
import authMiddleware from '../middlewares/authMiddlewares.js';

const router = express.Router();

import taskController from '../controllers/taskController.js';

router.get("/", taskController.getTask);
router.post("/createTask",taskController.createTask);
router.post("/updateTaskDone", taskController.updateTaskDone);
router.post("/deleteTask", taskController.deleteTask);

export default router;