let todos = [];
let nextTodoId = 1;

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const todoCount = document.getElementById("todoCount");
const clearCompletedButton = document.getElementById("clearCompletedButton");

function addTodo(text) {
    const trimmedText = text.trim();
    if (trimmedText === "") {
        return;
    }

    todos = [
        ...todos,
        {
            id: nextTodoId,
            text: trimmedText,
            completed: false,
        },
    ];
    nextTodoId += 1;
    renderTodos();
}

function toggleTodo(id) {
    todos = todos.map((todo) =>
        todo.id === id
            ? { ...todo, completed: !todo.completed }
            : todo
    );
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
    renderTodos();
}

function clearCompletedTodos() {
    todos = todos.filter((todo) => !todo.completed);
    renderTodos();
}

function createTodoItem(todo) {
    const listItem = document.createElement("li");
    listItem.className = "todo-item";
    if (todo.completed) {
        listItem.classList.add("todo-item--completed");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.setAttribute("aria-label", `Mark ${todo.text} as ${todo.completed ? "incomplete" : "complete"}`);
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const text = document.createElement("span");
    text.className = "todo-item__text";
    text.textContent = todo.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "todo-item__delete";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${todo.text}`);
    deleteButton.addEventListener("click", () => deleteTodo(todo.id));

    listItem.append(checkbox, text, deleteButton);
    return listItem;
}

function renderTodos() {
    todoList.replaceChildren();

    todos.forEach((todo) => {
        todoList.appendChild(createTodoItem(todo));
    });

    const countText = todos.length === 1 ? "1 todo" : `${todos.length} todos`;
    todoCount.textContent = countText;
    clearCompletedButton.disabled = !todos.some((todo) => todo.completed);
}

todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTodo(todoInput.value);
    todoInput.value = "";
    todoInput.focus();
});

clearCompletedButton.addEventListener("click", clearCompletedTodos);

renderTodos();
