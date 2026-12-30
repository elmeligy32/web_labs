"use strict";
let todos = [
    { id: 1, text: "See Lecture", done: false },
    { id: 2, text: "Solve assignment", done: false },
];
let nextId = 3, filterName = "All";
const field = document.querySelector("input");
const list = document.querySelector("ul");
function render() {
    list.replaceChildren();
    for (const task of todos) {
        if ((filterName === "Active" && task.done) ||
            (filterName === "Completed" && !task.done))
            continue;
        const row = document.createElement("li");
        const box = document.createElement("input");
        box.type = "checkbox";
        box.checked = task.done;
        box.setAttribute("aria-label", task.text);
        box.onchange = () => {
            task.done = box.checked;
            render();
        };
        const label = document.createElement("span");
        label.textContent = task.text;
        label.ondblclick = () => {
            const edit = document.createElement("input");
            edit.type = "text";
            edit.value = task.text;
            label.replaceWith(edit);
            edit.focus();
            edit.onkeydown = (e) => {
                if (e.key === "Enter") {
                    task.text = edit.value.trim() || task.text;
                    render();
                }
                if (e.key === "Escape")
                    render();
            };
        };
        const remove = document.createElement("button");
        remove.textContent = "×";
        remove.setAttribute("aria-label", "Delete " + task.text);
        remove.onclick = () => {
            todos = todos.filter((t) => t.id !== task.id);
            render();
        };
        row.append(box, label, remove);
        list.append(row);
    }
    const left = todos.filter((t) => !t.done).length;
    document.getElementById("count").textContent =
        left + " item" + (left === 1 ? "" : "s") + " left";
}
document.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    if (!field.value.trim())
        return;
    todos.push({ id: nextId++, text: field.value.trim(), done: false });
    field.value = "";
    render();
};
const filters = document.querySelectorAll("aside button");
filters.forEach((b) => b.addEventListener("click", () => {
    filterName = b.textContent;
    filters.forEach((x) => x.classList.toggle("active", x === b));
    render();
}));
document.getElementById("completed").onclick = () => {
    todos = todos.filter((t) => !t.done);
    render();
};
document.getElementById("clear").onclick = () => {
    todos = [];
    render();
};
render();
