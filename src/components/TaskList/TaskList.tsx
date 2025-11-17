type Task = {
  id: string;
  title: string;
  description?: string;
  completed?: boolean;
};

interface TaskItemProps {
  task: Task;
  onDelete?: () => void;
}

export function TaskItem({ task, onDelete }: TaskItemProps) {
  return (
    <div className="p-4 bg-white shadow rounded flex justify-between items-start">
      <div>
        <h3 className="text-xl font-semibold">{task.title}</h3>
        {task.description && <p className="text-gray-500">{task.description}</p>}
      </div>
      <div>
        <button
          onClick={onDelete}
          className="text-red-500 hover:text-red-700 ml-4"
          aria-label={`Delete ${task.title}`}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

interface TaskListProps {
  tasks: Task[];
  onDelete?: (id: string) => void;
}

function TaskList({ tasks, onDelete }: TaskListProps) {
  return (
    <div className="my-5">
      <h2 className="text-3xl font-bold mb-5">Task List</h2>

      {tasks.length === 0 ? (
        <p className="text-gray-400">No tasks available. Add one above!</p>
      ) : (
        <div className="flex flex-col gap-5">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onDelete={() => onDelete?.(task.id)} />
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;
