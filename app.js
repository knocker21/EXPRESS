

import express from "express";
import studentRouter from "./routes/studentRouter.js";
import mongoose from "mongoose";

import logger from "./middleware/logger.js"
import {errorHandler} from "./middleware/errorHandler.js";
import { notFoundHandler } from "./middleware/errorHandler.js";
import Student from "./model/students.js";
const app = express();
app.use(express.json());
//app.use(logger);
mongoose
.connect("mongodb://localhost:27017/Batch13")
.then((conn) => console.log("Connected to mongodb at", conn.connection.host))
.catch((err) => console.log("Error connecting to mongodb", err.message));
app.get("/", (req, res) => {
    res.send({ message: "Server is running" });
});
app.get("/error", (req, res) => {
    let err = new Error("This is test error simulation");
    throw err;
});

app.use("/api/students", studentRouter);
app.use(notFoundHandler);
app.use(errorHandler);
app.listen(3000, () => {
    console.log("Server is up and running");
});