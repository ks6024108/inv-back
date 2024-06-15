import express from "express";
import Auth from "../middlewares/authMiddleware";
import {
  createRequest,
  getAdminDashboardStatus,
  getRequestByStatus,
  getUserRequests,
  returnRequest,
  updateRequestStatus,
} from "./requestControllers";

const router = express.Router();

//create request
router.post("/", Auth, createRequest);

//update requets status
router.put("/status", Auth, updateRequestStatus);

//get request by status
router.get("/", Auth, getRequestByStatus);

//get user requests
router.get("/user", Auth, getUserRequests);

//admin dashboard status
router.get("/status", Auth, getAdminDashboardStatus);

//return request
router.put("/return", Auth,returnRequest);

export default router;
