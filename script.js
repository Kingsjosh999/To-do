const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

// Load saved tasks
window.onload = loadTasks;

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${taskText}</span>
    <button class="delete">X</button>
  `;

  // Mark complete on click
  li.querySelector("span").addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  // Delete task
  li.querySelector(".delete").addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  taskList.appendChild(li);
  taskInput.value = "";
  saveTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", taskList.innerHTML);
}

function loadTasks() {
  const data = localStorage.getItem("tasks");
  if (data) taskList.innerHTML = data;

  // Reattach event listeners after loading
  document.querySelectorAll("#task-list li").forEach(li => {
    li.querySelector("span").addEventListener("click", () => {
      li.classList.toggle("completed");
      saveTasks();
    });
    li.querySelector(".delete").addEventListener("click", () => {
      li.remove();
      saveTasks();
    });
  });
}