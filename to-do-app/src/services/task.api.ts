export const getTodayTasks = async () => {
  const response = await fetch("http://localhost:3001/api/tasks/today");

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return response.json();
};

export const addTask = async (payload: {
  title: string;
  description: string;
}) => {
  const response = await fetch("http://localhost:3001/api/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Failed to save task");
  }

  return response.json();
};
