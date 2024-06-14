import express from "express";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
import createHttpError from "http-errors";
import authRoutes from "../src/auth/authRoutes.js";
const app = express();

app.use(express.json());

app.use("/api/v1/auth", authRoutes);

app.use(globalErrorHandler);

export default app;
