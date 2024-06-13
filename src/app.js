import express from "express";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
import createHttpError from "http-errors";

const app = express();

app.use(express.json());




app.use(globalErrorHandler);
export default app;
