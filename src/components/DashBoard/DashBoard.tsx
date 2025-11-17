import type { Task } from "../../types";
import TaskList from "../TaskList/TaskList";


interface DashBoardProps {
  tasks: Task[];
  onDelete?: (id: string) => void;
}

function DashBoard({ tasks, onDelete }: DashBoardProps) {
  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const pendingCount = tasks.filter((t) => t.status === "pending").length;
  const inProgressCount = tasks.filter((t) => t.status === "in-progress").length;

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime())
    .slice(0, 3);

  return (
    <div className="px-2 md:px-8">
      <h2 className="text-3xl my-5 font-bold">Dashboard</h2>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="bg-zinc-800 p-4 rounded-lg shadow-md flex-1">
          <h3 className="text-xl font-semibold mb-2">Stats</h3>
          <div className="space-y-1 text-gray-300">
            <div>✅ Completed: {completedCount}</div>
            <div>⏳ Pending: {pendingCount}</div>
            <div>🚧 In Progress: {inProgressCount}</div>
          </div>
        </div>

        <div className="bg-zinc-800 p-4 rounded-lg shadow-md flex-1">
          <h3 className="text-xl font-semibold mb-2">Recently Created</h3>
          <ul className="space-y-1 text-gray-300">
            {recentTasks.map((task) => (
              <li key={task.id}>
                <span className="font-medium">{task.title}</span> — {task.dueDate}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <TaskList tasks={tasks} onDelete={onDelete} />
    </div>
  );
}

export default DashBoard;
