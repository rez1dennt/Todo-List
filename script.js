document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.querySelector("[data-todoInput]");
  const addButton = document.querySelector("[data-add-button]");
  const todoList = document.querySelector("[data-todo-list]");
  const totalCount = document.querySelector("[data-total-count]");
  const completedCount = document.querySelector("[data-completed-count]");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const updateStats = () => {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    totalCount.textContent = total;
    completedCount.textContent = completed;
  };

  const saveTasks = () => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    updateStats();
  };

  const createTaskElement = (task) => {
    const li = document.createElement("li");
    li.className = `todo-item ${task.completed ? "completed" : ""}`;
    li.innerHTML = `
<span class="todo-text">${task.text}</span>
    <div class="todo-actions">
        <button class="delete-btn">Удалить</button>
    </div>
`;

    li.querySelector(".todo-text").addEventListener("click", () => {
      task.completed = !task.completed;
      li.classList.toggle("completed");
      saveTasks();
    });

    li.querySelector(".delete-btn").addEventListener("click", (e) => {
      tasks = tasks.filter((t) => t.id !== task.id);
      li.remove();
      saveTasks();
    });

    return li;
  };

  function renderTasks() {
    todoList.innerHTML = "";
    tasks.forEach((task) => {
      todoList.appendChild(createTaskElement(task));
    });
    updateStats();
  }

  const addTask = () => {
    const taskText = todoInput.value.trim();
    if (taskText === "") return;

    const task = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    tasks.push(task);
    todoList.appendChild(createTaskElement(task));
    todoInput.value = "";
    saveTasks();
  };

  addButton.addEventListener("click", addTask);

  todoInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  });
  renderTasks();
});
