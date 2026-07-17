const todoForm = document.querySelector(".input-container");
const todoInput = document.querySelector(".todo-input");
const todoList = document.querySelector(".todo-list");

// Save todos
let todos = [];

// Function for save todos in local storage
const saveTodos = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// FUnction for import saved todo items
const loadTodos = () => {
    todos = JSON.parse(localStorage.getItem("todos")) || [];
    renderTodos(todos);
}

// function for generate id for todoItems
const generateId = () => Date.now();

// Function for create todo item
const createTodoItem = ({id, text, completed}) => {
    // Create node element
    const todoItem = document.createElement("li");

    const titleAndCheckbBoxContainer = document.createElement("div");
    const todoCheckBox = document.createElement("input");
    const labelCheckBox = document.createElement("label");
    const todoTextContainer = document.createElement("label");
    const todoText = document.createElement("span");

    const deleteButton = document.createElement("button");

    const checkBoxIcon = `
        <svg fill="transparent" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>
    `;
    const deleteIcon = `
        <svg fill="var(--secondary-color)" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
    `;

    // Add Class, attribute and text content...
    todoItem.classList.add("todo-item");
    todoItem.dataset.id = id;
    titleAndCheckbBoxContainer.classList.add("title-and-checkbox-container");
    todoCheckBox.id = `todo-checkbox-${id}`;
    todoCheckBox.classList.add("todo-checkbox");
    todoCheckBox.type = "checkbox";
    todoCheckBox.checked = completed;
    labelCheckBox.classList.add("label-checkbox");
    labelCheckBox.setAttribute("for", todoCheckBox.id);
    todoTextContainer.classList.add("todo-text-container");
    todoTextContainer.setAttribute("for", todoCheckBox.id);
    todoText.classList.add("todo-text");
    todoText.textContent = text;
    deleteButton.classList.add("delete-btn");
    deleteButton.type = "button";

    // Importing (for last to first)
    deleteButton.innerHTML = deleteIcon;
    todoTextContainer.append(todoText);
    labelCheckBox.innerHTML = checkBoxIcon;

    titleAndCheckbBoxContainer.append(todoCheckBox, labelCheckBox, todoTextContainer);

    todoItem.append(titleAndCheckbBoxContainer, deleteButton);

    return todoItem;
}

// Render todo item and import to DOM
const renderTodos = (todos) => {
    // Reset todo list
    todoList.replaceChildren();

    todos.forEach((todo) => {
        todoList.append(createTodoItem(todo));
    })
}

// Removing the default for behavior
todoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const todoText = todoInput.value.trim();

    if (!todoText) return;

    const todo = {
        id: generateId(),
        text: todoText,
        completed: false,
    };

    // Save todo in todos
    todos.push(todo);

    renderTodos(todos);

    // Save tods in local storage
    saveTodos();

    // Reset input
    todoInput.value = "";
})

// Delete todo
todoList.addEventListener("click", (e) => {
    const deleteButton = e.target.closest(".delete-btn");

    if (!deleteButton) return;

    const todoItem = deleteButton.closest(".todo-item");
    const todoId = Number(todoItem.dataset.id);    

    // Remove todo in todos
    todos = todos.filter((todo) => todo.id !== todoId);

    renderTodos(todos);

    saveTodos();
})


todoList.addEventListener("change", (e) => {
    if (!e.target.matches(".todo-checkbox")) return;
    
    const checkbox = e.target;

    const todoItem = checkbox.closest(".todo-item");
    const todoId = Number(todoItem.dataset.id);  

    const todo = todos.find((todo) => todo.id === todoId);

    if (!todo) return;

    todo.completed = checkbox.checked;

    saveTodos();
})



// Initial todo
loadTodos();