import express from "express";
import { loginController, registerController } from "./authControllers.js";

const router = express.Router();

//register
router.post("/register",registerController);

//login
router.post("/login", loginController);


export default router;
