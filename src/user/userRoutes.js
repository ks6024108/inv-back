import express from "express";
import { userProfileController } from "./userControllers";

const router = express.Router();

// user profile
router.get('/users/profile/:userId',userProfileController)

export default router;
