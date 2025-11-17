import { useState, useEffect } from "react";
import type { Task } from "./types";
import TaskForm from "./components/TaskForm/TaskForm";
import DashBoard from "./components/DashBoard/DashBoard";


function App() {
  // State for all tasks
  const [tasks, setTasks] = useState<Task[]>([]);

  // Add a new task
  function addTask(task: Task) {
    setTasks((prev) => [task, ...prev]);
  }

  // Delete a task by ID
  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  // Load tasks from localStorage on first render
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="flex flex-col items-center bg-zinc-900 text-white min-h-screen">
      <h1 className="text-5xl my-10">Task Manager Dashboard</h1>

      <div className="w-full max-w-4xl px-6 flex flex-col gap-8">
        {/* Task creation form */}
        <TaskForm onSubmit={addTask} />

        {/* Dashboard with stats + task list */}
        <DashBoard tasks={tasks} onDelete={deleteTask} />
      </div>
    </div>
  );
}

export default App;
