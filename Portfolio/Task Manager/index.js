// Date and Time
const dateTime = document.getElementById("dateTime");
dateTime.innerHTML = new Date().toLocaleString();

// Input and Task List
const taskInput = document.getElementById("task");
const taskList = document.getElementById("taskList");

// Counters
const taskCount = document.getElementById("taskCount");
const completedCount = document.getElementById("completedCount");

// =========================
// Save Tasks
// =========================
function SaveTasks(){

    localStorage.setItem("tasks", taskList.innerHTML);

}

// =========================
// Load Tasks
// =========================
function LoadTasks(){

    const savedTasks = localStorage.getItem("tasks");

    if(savedTasks != null){
        taskList.innerHTML = savedTasks;
    }

    UpdateCounts();

}

// Update Task Statistics
function UpdateCounts(){

    taskCount.innerHTML = taskList.children.length;

    const completedTasks = document.querySelectorAll(".completed");

    completedCount.innerHTML = completedTasks.length;

}

// Add a New Task
function AddTask(){

    const task = taskInput.value.trim();

    if(task == ""){
        alert("Please enter a task.");
        return;
    }

    const listItem = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.innerHTML = task;

    const buttonContainer = document.createElement("div");
    buttonContainer.className = "task-buttons";

    const completeButton = document.createElement("button");
    completeButton.innerHTML = "Complete";
    completeButton.className = "complete-btn";

    completeButton.onclick = function(){

        taskText.classList.toggle("completed");

        SaveTasks();

        UpdateCounts();

    };

    const deleteButton = document.createElement("button");
    deleteButton.innerHTML = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.onclick = function(){

        listItem.remove();

        SaveTasks();

        UpdateCounts();

    };

    buttonContainer.appendChild(completeButton);
    buttonContainer.appendChild(deleteButton);

    listItem.appendChild(taskText);
    listItem.appendChild(buttonContainer);

    taskList.appendChild(listItem);

    taskInput.value = "";

    SaveTasks();

    UpdateCounts();

}

// Clear All Tasks
function ClearTasks(){

    if(taskList.children.length == 0){
        alert("There are no tasks to clear.");
        return;
    }

    taskList.innerHTML = "";

    SaveTasks();

    UpdateCounts();

}


LoadTasks();