// Define possible task statuses
export type TaskStatus = "pending" | "in-progress" | "completed";

// Define possible task priorities
export type TaskPriority = "low" | "medium" | "high";

// Define the Task interface
export interface Task {
  id: string;            // unique identifier
  title: string;         // short title for the task
  description: string;   // details about the task
  status: TaskStatus;    // current status
  priority: TaskPriority;// importance level
  dueDate: string;       // ISO date string (e.g. "2025-11-20")
}
