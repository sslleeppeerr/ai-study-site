const todayDate = document.getElementById("todayDate");
const dailyMessage = document.getElementById("dailyMessage");
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const messages = [
  "今天也在一步一步学会使用AI完成网页开发。",
  "先完成一个小功能，再完成一个页面，就已经很棒了。",
  "把任务拆小，一步一步完成，会更轻松。",
  "今天的目标不是完美，而是顺利完成实验。 "
];

function renderTodayInfo() {
  const now = new Date();
  todayDate.textContent = now.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long"
  });

  const index = now.getDate() % messages.length;
  dailyMessage.textContent = messages[index];
}

function getTasks() {
  const savedTasks = localStorage.getItem("studyTasks");
  if (!savedTasks) {
    return [
      { text: "完成个人网站页面浏览", done: false },
      { text: "添加至少一个自己的任务", done: false },
      { text: "保存网站并准备部署", done: false }
    ];
  }
  return JSON.parse(savedTasks);
}

function saveTasks(tasks) {
  localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

function renderTasks() {
  const tasks = getTasks();
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `todo-item${task.done ? " done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => {
      const nextTasks = getTasks();
      nextTasks[index].done = checkbox.checked;
      saveTasks(nextTasks);
      renderTasks();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    li.appendChild(checkbox);
    li.appendChild(text);
    taskList.appendChild(li);
  });
}

function addTask() {
  const value = taskInput.value.trim();
  if (!value) {
    alert("请先输入任务内容。");
    return;
  }

  const tasks = getTasks();
  tasks.push({ text: value, done: false });
  saveTasks(tasks);
  taskInput.value = "";
  renderTasks();
}

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

renderTodayInfo();
renderTasks();
