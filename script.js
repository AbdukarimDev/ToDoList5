const form = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const text = taskInput.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  li.textContent = text;

  const btn = document.createElement("button");
  btn.textContent = "🗑";

  btn.addEventListener("click", function () {
    li.remove();
  });

  li.appendChild(btn);
  taskList.appendChild(li);

  taskInput.value = "";
});
