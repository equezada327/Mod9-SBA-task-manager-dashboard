type Task = {
  id?: string;
  title: string;
  description?: string;
  dueDate?: string;
  status?: "todo" | "in-progress" | "done" | string;
  priority?: "low" | "medium" | "high" | string;
};

import { TrashIcon } from "@heroicons/react/24/outline";

interface TaskItemProps {
  task: Task;
  onDelete?: () => void;
}

export default function TaskItem({ task, onDelete }: TaskItemProps) {
  return (
    <div className="flex flex-col gap-2 text-base border border-zinc-700 bg-zinc-800 p-4 rounded-lg shadow-md">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-lg text-white">{task.title}</h3>
        <span className="text-sm text-gray-400">Due: {task.dueDate}</span>
      </div>
      <p className="text-gray-300">{task.description}</p>
      <div className="flex gap-4 text-sm text-gray-200">
        <span>Status: <span className="font-medium">{task.status}</span></span>
        <span>Priority: <span className="font-medium">{task.priority}</span></span>
      </div>
      {onDelete && (
        <button
          onClick={onDelete}
          className="self-start mt-2 flex items-center gap-1 text-red-400 hover:text-red-200"
        >
          <TrashIcon className="h-5 w-5" /> Delete
        </button>
      )}
    </div>
  );
}
