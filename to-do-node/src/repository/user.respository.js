import { pool } from "../config/db.js";

export const addUserRepository = async (username, email, password) => {
  await pool.query(
    "SELECT register_user($1, $2, $3)",
    [username, email, password]
  );
};
export const loginUserRepository = async (username, email, password) => {
  const user=await pool.query(
    "SELECT fetch_user($1)",
    [ email]
  );
  return user;
};