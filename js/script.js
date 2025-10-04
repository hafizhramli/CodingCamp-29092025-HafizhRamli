document.addEventListener("DOMContentLoaded", () => {
  const todoForm = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const dateInput = document.getElementById("date-input");
  const todoList = document.getElementById("todo-list");
  const filter = document.getElementById("filter");

  function validateInput(task, date) {
    if (task.trim() === "") {
      alert("Please enter a task.");
      return false;
    }
    if (date === "") {
      alert("Please select a date.");
      return false;
    }
    return true;
  }

  function addTask(task, date) {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${task} - <small>${date}</small></span>
      <button class="delete-btn">Delete</button>
    `;

    li.querySelector(".delete-btn").addEventListener("click", () => {
      li.remove();
    });

    todoList.appendChild(li);
  }

  todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const task = todoInput.value;
    const date = dateInput.value;

    if (validateInput(task, date)) {
      addTask(task, date);
      todoInput.value = "";
      dateInput.value = "";
    }
  });

  filter.addEventListener("change", () => {
    const filterValue = filter.value;
    const items = todoList.querySelectorAll("li");
    const today = new Date().toISOString().split("T")[0];

    items.forEach((item) => {
      const taskDate = item.querySelector("small").textContent;

      if (filterValue === "all") {
        item.style.display = "flex";
      } else if (filterValue === "today" && taskDate === today) {
        item.style.display = "flex";
      } else if (filterValue === "upcoming" && taskDate > today) {
        item.style.display = "flex";
      } else {
        item.style.display = "none";
      }
    });
  });
});
