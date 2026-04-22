import express from 'express';

const userRouter = express.Router();

import userController from '../controllers/userController.js';

userRouter.get("/login", userController.login);
userRouter.post("/register", userController.register);

export default userRouter;