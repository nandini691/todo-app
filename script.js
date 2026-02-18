let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* Save to Local Storage */
function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* Render Tasks */
function renderTasks(){
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if(task.completed) li.classList.add("completed");

    li.innerHTML = `
      <span>${task.text}</span>
      <div class="task-btns">
        <button class="check" onclick="toggleTask(${index})">✔</button>
        <button class="delete" onclick="deleteTask(${index})">✖</button>
      </div>
    `;

    list.appendChild(li);
  });
}

/* Add Task */
function addTask(){
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if(!text) return;

  tasks.push({ text, completed:false });
  saveTasks();
  renderTasks();
  input.value="";
}

/* Toggle Complete */
function toggleTask(index){
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

/* Delete Task */
function deleteTask(index){
  tasks.splice(index,1);
  saveTasks();
  renderTasks();
}

/* Enter key support */
document.getElementById("taskInput")
  .addEventListener("keypress", e=>{
    if(e.key==="Enter") addTask();
  });

renderTasks();
