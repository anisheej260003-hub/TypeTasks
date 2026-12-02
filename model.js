export function addTask(tasks, title) {
    const maxId = tasks.reduce((max, task) => task.id > max ? task.id : max, 0);
    const newTask = {
        id: maxId + 1,
        title: title,
        status: "todo"
    };
    return [...tasks, newTask];
}
export function completeTask(tasks, id) {
    return tasks.map((task) => task.id === id
        ? { ...task, status: "done" }
        : task);
}
export function filterByStatus(tasks, status) {
    return tasks.filter((task) => task.status === status);
}
// Extra operation
export function deleteTask(tasks, id) {
    return tasks.filter((task) => task.id !== id);
}
export function advanceTask(tasks, id) {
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
