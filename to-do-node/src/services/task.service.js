import { getTodayTasksRepo } from "../repository/task.repository.js";
import { addTaskRepo } from "../repository/task.repository.js";
import { addUserRepository ,loginUserRepository} from "../repository/user.respository.js";



export const getTodayTasksService = async () => {
  // business rules can come here later
  return await getTodayTasksRepo();
};

export const addTaskService = async (data) => {
  const { title, description } = data;
  if (!title) {
    throw new Error("Title is required");
  }
  await addTaskRepo(title, description);
};
export const registerUserService=async(data)=>{
  const {username,email,password}=data;
  await addUserRepository(username,email,password)
}
export const loginUserService=async(data)=>{
  const {email}=data;
  const user_details=await loginUserRepository(email)
  return user_details;
}