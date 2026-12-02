import { addTask, advanceTask, deleteTask, filterByStatus } from "./model.js";
let tasks = [];
let filter = "all";
const titleInput = document.getElementById("title");
const addBtn = document.getElementById("add");
const listEl = document.getElementById("list");
const filterButtons = document.querySelectorAll("[data-filter]");
function isTaskStatus(value) {
    return (value === "todo" ||
        value === "in-progress" ||
        value === "done");
}
function render() {
    const shown = filter === "all"
        ? tasks
        : filterByStatus(tasks, filter);
    listEl.innerHTML = "";
    for (const task of shown) {
        const li = document.createElement("li");
        li.className = "task";
        const info = document.createElement("div");
        info.className = "task-info";
        const taskTitle = document.createElement("strong");
        taskTitle.textContent = task.title;
        const status = document.createElement("span");
        status.className = "task-status";
        status.textContent = task.status;
        info.appendChild(taskTitle);
        info.appendChild(status);
        const actions = document.createElement("div");
        actions.className = "task-actions";
        const advanceBtn = document.createElement("button");
        advanceBtn.textContent =
            task.status === "done" ? "Completed" : "Advance →";
        advanceBtn.disabled = task.status === "done";
        advanceBtn.onclick = () => {
            tasks = advanceTask(tasks, task.id);
            render();
        };
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = () => {
            tasks = deleteTask(tasks, task.id);
            render();
        };
        actions.appendChild(advanceBtn);
        actions.appendChild(deleteBtn);
        li.appendChild(info);
        li.appendChild(actions);
        listEl.appendChild(li);
    }
    filterButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.filter === filter);
    });
}
addBtn.onclick = () => {
    const title = titleInput.value.trim();
    if (!title)
        return;
    tasks = addTask(tasks, title);
    titleInput.value = "";
    render();
};
titleInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addBtn.click();
    }
});
filterButtons.forEach((button) => {
    button.onclick = () => {
        const selected = button.dataset.filter;
        if (selected === "all" || (selected && isTaskStatus(selected))) {
            filter = selected;
            render();
        }
    };
});
render();
