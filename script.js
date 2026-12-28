
let tasks = [];
let editIndex = -1;

function addTask() {
    let name = document.getElementById("taskInput").value;
    let date = document.getElementById("taskDate").value;
    let time = document.getElementById("taskTime").value;

    if (name == "") {
        alert("Enter a task");
    }
    else {
        if (editIndex == -1) {
            tasks.push({
                name: name,
                date: date,
                time: time,
                completed: false
            });
        }
        else {
            tasks[editIndex].name = name;
            tasks[editIndex].date = date;
            tasks[editIndex].time = time;
            editIndex = -1;
            document.getElementById("addBtn").innerText = "Add Task";
        }

        document.getElementById("taskInput").value = "";
        document.getElementById("taskDate").value = "";
        document.getElementById("taskTime").value = "";

        displayTasks();
    }
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        list.innerHTML += `
            <div class="task">
                <div class="task-info">
                    <strong>${tasks[i].completed ? "<del>" + tasks[i].name + "</del>" : tasks[i].name}</strong>
                    <p>Date: ${tasks[i].date}</p>
                    <p>Time: ${tasks[i].time}</p>
                </div>

                <div class="actions">
                    <button class="complete" onclick="completeTask(${i})">Done</button>
                    <button class="edit" onclick="editTask(${i})">Edit</button>
                    <button class="delete" onclick="deleteTask(${i})">Delete</button>
                </div>
            </div>
        `;
    }
}

function completeTask(i) {
    tasks[i].completed = !tasks[i].completed;
    displayTasks();
}

function editTask(i) {
    document.getElementById("taskInput").value = tasks[i].name;
    document.getElementById("taskDate").value = tasks[i].date;
    document.getElementById("taskTime").value = tasks[i].time;

    editIndex = i;
    document.getElementById("addBtn").innerText = "Update Task";
}

function deleteTask(i) {
    tasks.splice(i, 1);
    displayTasks();
}
