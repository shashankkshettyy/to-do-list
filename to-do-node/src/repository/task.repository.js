import { pool } from "../config/db.js";
export const getTodayTasksRepo = async () => {
  const query = "SELECT * FROM get_today_tasks()";
  const { rows } = await pool.query(query);
  return rows;
};
export const addTaskRepo = async (title, description) => {
  await pool.query(
    "SELECT add_task($1, $2)",
    [title, description]
  );
};