import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";
import { addTask } from "../../services/task.api";

interface AddNewListProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
}

const AddNewList: React.FC<AddNewListProps> = ({ open, onClose, onSave }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSave = async () => {
    try {
      await addTask({
        title,
        description,
      });
      onClose(); // close dialog
      onSave(); // notify parent to refresh
      setTitle("");
      setDescription("");

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          backgroundColor: "rgba(30, 41, 59, 0.85)", // slate-800
          backdropFilter: "blur(12px)",
          color: "white",
          borderRadius: 3,
        },
      }}
    >
      <DialogTitle sx={{ fontWeight: "bold" }}>Add New List</DialogTitle>

      <DialogContent sx={{ mt: 1 }}>
        <TextField
          label="Title"
          fullWidth
          required
          margin="normal"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          InputLabelProps={{ style: { color: "#cbd5f5" } }}
          InputProps={{
            style: { color: "white" },
          }}
        />

        <TextField
          label="Description"
          fullWidth
          multiline
          rows={3}
          margin="normal"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          InputLabelProps={{ style: { color: "#cbd5f5" } }}
          InputProps={{
            style: { color: "white" },
          }}
        />
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSave}
          sx={{
            backgroundColor: "#6366f1",
            "&:hover": { backgroundColor: "#4f46e5" },
          }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddNewList;
