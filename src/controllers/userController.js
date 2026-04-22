import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import bcrypt from "bcrypt";

dotenv.config();

async function login(req, res) {
    try {
        const hashPassword = await bcrypt.hash(req.body.password,5);
        const result = await userModel.login(req.body.email, hashPassword);
        
        if (result) {
            const token = jwt.sign({
                email: result.email,
                username: result.username,
                password: result.password
            },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
            );
            res.json(token);
        }

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function register(req, res) {
    try {
        const hashPassword = await bcrypt.hash(req.body.password,5);
        const result = await userModel.register(req.body.email, req.body.username, hashPassword);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const userController = {
    login,
    register
};

export default userController;