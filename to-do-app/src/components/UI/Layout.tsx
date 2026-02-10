import React, { useEffect, useState } from "react";
import ListDetails from "../ListManagement/ListDetails";
import { Button } from "@mui/material";
import AddNewList from "../ListManagement/AddNewList";

const Layout: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [reload, setReload] = useState(false);
  const refreshTasks = () => {
    setReload((prev) => !prev);
  };
  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-gradient-to-br from-[#e0e7ff] via-[#f0f9ff] to-[#fdf2f8]">
      <main className="flex-1 p-8 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-row justify-between"></div>
          <div className=" rounded-xl bg-slate-800/70 backdrop-blur shadow-2xl border border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  My To-Do List
                </h1>
                <p className="text-sm text-slate-400">
                  Track and manage your daily tasks
                </p>
              </div>
              <Button variant="contained" onClick={() => setOpen(true)}>
                Add New List
              </Button>
            </div>
            <div className=" bg-slate-800/70 backdrop-blur shadow-2xl mt-6">
              <ListDetails reload={reload} />
            </div>
          </div>

          <div className="rounded-xl bg-slate-800/70 backdrop-blur shadow-2xl border border-slate-700 p-6 mt-10">
            <h1 className="font-bold">Task Completed Today</h1>
          </div>
        </div>
      </main>
      <AddNewList
        open={open}
        onClose={() => setOpen(false)}
        onSave={refreshTasks}
      />
    </div>
  );
};

export default Layout;
