import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { getTodayTasks } from "../../services/task.api";
import { useEffect, useState } from "react";
import { CircularProgress } from "@mui/material";

interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
}

export default function ListDetails({ reload }: { reload: boolean }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTaskDetails = async () => {
      try {
        const data = await getTodayTasks();
        setTasks(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTaskDetails();
  }, [reload]);

  if (loading) {
    return (
      <div className="flex justify-center p-6">
        <CircularProgress />
      </div>
    );
  }

  if (error) {
    return <div className="text-red-400 p-4">{error}</div>;
  }

  return (
    <TableContainer
      component={Paper}
      sx={{
        backgroundColor: "rgba(74, 205, 238, 0.7)", // slate-800/70
        backdropFilter: "blur(12px)",
        boxShadow: "none",
        border: "1px solid rgb(0, 0, 0)", // slate-700
        borderRadius: "12px",
      }}
    >
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead
          sx={{
            backgroundColor: "rgba(110, 130, 156, 0.9)", // slate-900
          }}
        >
          <TableRow>
            <TableCell
              sx={{
                fontWeight: "bold",
              }}
              align="left"
            >
              Today Task
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "bold",
              }}
              align="left"
            >
              Description
            </TableCell>
            <TableCell
              sx={{
                fontWeight: "bold",
              }}
              align="left"
            >
              Status
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task.id}>
              <TableCell align="left">{task.title}</TableCell>
              <TableCell align="left">{task.description}</TableCell>
              <TableCell align="left">{task.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
