import express from "express";

import Auth from "../middlewares/authMiddleware.js";
import { getAdmins, getUsers } from "./adminControllers.js";
import AdminAuth from "../middlewares/adminauth.js";

const router = express.Router();

//get all admins
router.get("/getadmins", Auth, AdminAuth, getAdmins);

//get all users
router.get("/getallusers", Auth, AdminAuth, getUsers);

export default router;
