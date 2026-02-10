import express from "express";
import { getTodayTasks, addTask } from "../controllers/task.controller.js";
import {registerUserController,loginUserController } from "../controllers/user.contoller.js";
const router = express.Router();
export default router;
router.get("/today", getTodayTasks);
router.post("/", addTask);
router.post("/user", registerUserController);
router.post("/login", loginUserController);