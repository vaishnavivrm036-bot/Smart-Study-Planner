function addTask() {
  const task = document.getElementById("task").value;
  const deadline = document.getElementById("deadline").value;
  const priority = document.getElementById("priority").value;

  if (!task || !deadline) {
    alert("Please fill in all fields.");
    return;
  }

  const taskList = document.getElementById("taskList");
  const taskItem = document.createElement("div");
  taskItem.className = "task-item";
  taskItem.innerHTML = `
    <strong>${task}</strong><br>
    Deadline: ${deadline} | Priority: ${priority}
    <br><button onclick="this.parentElement.remove()">❌ Delete</button>
  `;
  taskList.appendChild(taskItem);

  document.getElementById("task").value = "";
  document.getElementById("deadline").value = "";
  document.getElementById("priority").value = "Medium";
}

function clearAll() {
  document.getElementById("taskList").innerHTML = "";
}