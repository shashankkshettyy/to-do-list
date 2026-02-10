import { getTodayTasksService } from "../services/task.service.js";
import { addTaskService } from "../services/task.service.js";

export const getTodayTasks= async(req,res)=>{
    try {
    const tasks = await getTodayTasksService();
    res.status(200).json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch tasks" });
  }  
}

export const addTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    await addTaskService({ title, description });
    res.status(201).json({
      message: "Task added successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      message: error.message || "Failed to add task",
    });
  }
};



