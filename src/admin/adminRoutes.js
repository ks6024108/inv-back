import express from "express";

import Auth from "../middlewares/authMiddleware.js";
import { getAdmins, getUsers } from "./adminControllers.js";

const router = express.Router();

//get all admins
router.get("/getadmins", Auth, getAdmins);

//get all users
router.get("/getallusers", Auth, getUsers);

export default router;
