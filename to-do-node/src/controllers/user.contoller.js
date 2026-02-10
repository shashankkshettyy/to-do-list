import {
  registerUserService,
  loginUserService,
} from "../services/task.service.js";

export const registerUserController = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    await registerUserService({ username, email, password });
    res.status(201).json({
      message: "User added successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      message: error.message || "Failed to add User",
    });
  }
};
export const loginUserController = async (req, res) => {
  try {
    const { email } = req.body;
    const userdetails = await loginUserService({ email });
    res.status(200).json(userdetails);
    console.log("fetched")
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
  //   console.log(userdetails);
};
