const taskInput = document.getElementById("task-input");
const taskDate = document.getElementById("task-date");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearBtn = document.getElementById("clear-btn");

document.addEventListener("DOMContentLoaded", loadTasks);
addBtn.addEventListener("click", addTask);
clearBtn.addEventListener("click", clearAllTasks);
filterBtns.forEach(btn => btn.addEventListener("click", filterTasks));

function addTask() {
  const taskText = taskInput.value.trim();
  const dueDate = taskDate.value;

  if (taskText === "") return;

  createTaskElement(taskText, dueDate);
  saveTask(taskText, dueDate);
  taskInput.value = "";
  taskDate.value = "";
}

function createTaskElement(taskText, dueDate, isCompleted = false) {
  const li = document.createElement("li");
  if (isCompleted) li.classList.add("completed");

  // Task text
  const span = document.createElement("span");
  span.textContent = taskText;
  span.classList.add("task-text");

  // Due date
  if (dueDate) {
    const dateSpan = document.createElement("span");
    dateSpan.textContent = dueDate;
    dateSpan.classList.add("task-date");
    li.appendChild(dateSpan);
  }

  // Mark complete on click
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateLocalStorage();
  });

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");
  editBtn.addEventListener("click", () => {
    const newText = prompt("Edit Task:", span.textContent);
    if (newText) {
      span.textContent = newText;
      updateLocalStorage();
    }
  });

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
    updateLocalStorage();
  });

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

function saveTask(taskText, dueDate) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: taskText, date: dueDate, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => {
    createTaskElement(task.text, task.date, task.completed);
  });
}

function updateLocalStorage() {
  const tasks = [];
  taskList.querySelectorAll("li").forEach(li => {
    const text = li.querySelector(".task-text").textContent;
    const date = li.querySelector(".task-date")?.textContent || "";
    const completed = li.classList.contains("completed");
    tasks.push({ text, date, completed });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function clearAllTasks() {
  taskList.innerHTML = "";
  localStorage.removeItem("tasks");
}

function filterTasks(e) {
  const filter = e.target.dataset.filter;
  document.querySelector(".filter-btn.active").classList.remove("active");
  e.target.classList.add("active");

  taskList.querySelectorAll("li").forEach(li => {
    if (filter === "all") li.style.display = "flex";
    else if (filter === "active") li.style.display = li.classList.contains("completed") ? "none" : "flex";
    else if (filter === "completed") li.style.display = li.classList.contains("completed") ? "flex" : "none";
  });
}
