// گرفتن عناصر HTML
const input = document.querySelector("#todoInput");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todoList");

const allBtn = document.querySelector("#allBtn");
const activeBtn = document.querySelector("#activeBtn");
const completedBtn = document.querySelector("#completedBtn");
const clearCompletedBtn = document.querySelector("#clearCompletedBtn");

const stats = document.querySelector("#stats");
const darkModeBtn = document.querySelector("#darkModeBtn");

// داده‌ها

// اگر قبلاً چیزی ذخیره شده باشد، از localStorage بخوان
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// فیلتر فعلی
let currentFilter = "all";

// توابع کمکی

// ذخیره todos در localStorage
const saveTodos = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
};
// رندر لیست + آمار
const renderTodos = () => {
  // پاک کردن لیست قبلی
  todoList.innerHTML = "";

  // اعمال فیلتر
  let filteredTodos = todos;

  if (currentFilter === "active") {
    filteredTodos = todos.filter(todo => !todo.completed);
  }

  if (currentFilter === "completed") {
    filteredTodos = todos.filter(todo => todo.completed);
  }

  // ساخت آیتم‌ها
  filteredTodos.forEach(todo => {
    const li = document.createElement("li");
    li.textContent = todo.text;

    // اگر انجام شده بود
    if (todo.completed) {
      li.classList.add("completed");
    }

    // دکمه Done
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";
    doneBtn.addEventListener("click", () => {
      todos = todos.map(t =>
        t.id === todo.id ? { ...t, completed: !t.completed } : t
      );
      saveTodos();
      renderTodos();
    });

    // دکمه Delete
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      todos = todos.filter(t => t.id !== todo.id);
      saveTodos();
      renderTodos();
    });

    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });

  // Stats (آمار)
  const completedCount = todos.reduce((count, todo) => {
    return todo.completed ? count + 1 : count;
  }, 0);

  stats.textContent = `${completedCount} از ${todos.length} انجام شده`;
};

// اضافه کردن Todo
const addTodo = () => {
  if (input.value === "") {
    alert("لطفاً یه کار وارد کن");
    return;
  }

  const newTodo = {
    id: Date.now(),
    text: input.value,
    completed: false
  };

  todos = [...todos, newTodo];
  saveTodos();
  renderTodos();
  input.value = "";
};

// کلیک روی دکمه
addBtn.addEventListener("click", addTodo);

// زدن Enter داخل input
input.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    addTodo();
  }
});

// فیلترها
allBtn.addEventListener("click", () => {
  currentFilter = "all";
  renderTodos();
});

activeBtn.addEventListener("click", () => {
  currentFilter = "active";
  renderTodos();
});

completedBtn.addEventListener("click", () => {
  currentFilter = "completed";
  renderTodos();
});

// حذف انجام‌شده‌ها
clearCompletedBtn.addEventListener("click", () => {
  todos = todos.filter(todo => !todo.completed);
  saveTodos();
  renderTodos();
});

// دارک مود
darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("darkMode", isDark);
});

// اگر قبلاً دارک مود فعال بوده
const savedDarkMode = localStorage.getItem("darkMode");
if (savedDarkMode === "true") {
  document.body.classList.add("dark");
}

renderTodos();
