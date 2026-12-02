export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

export function addTask(tasks: Task[], title: string): Task[] {
  const maxId = tasks.reduce(
    (max, task) => task.id > max ? task.id : max,
    0
  );

  const newTask: Task = {
    id: maxId + 1,
    title: title,
    status: "todo"
  };

  return [...tasks, newTask];
}

export function completeTask(tasks: Task[], id: number): Task[] {
  return tasks.map((task) =>
    task.id === id
      ? { ...task, status: "done" }
      : task
  );
}

export function filterByStatus(
  tasks: Task[],
  status: TaskStatus
): Task[] {
  return tasks.filter((task) => task.status === status);
}

// Extra operation
export function deleteTask(tasks: Task[], id: number): Task[] {
  return tasks.filter((task) => task.id !== id);
}
export function advanceTask(tasks: Task[], id: number): Task[] {
  return tasks.map((task) => {
    if (task.id === id) {
      if (task.status === "todo") {
        return { ...task, status: "in-progress" };
      }

      if (task.status === "in-progress") {
        return { ...task, status: "done" };
      }
    }

    return task;
  });
}