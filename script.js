
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
displayTasks();
// Add Task
function addTask() {

    let taskInput = document.getElementById("taskInput");
    let dateInput = document.getElementById("dateInput");

    let task = taskInput.value.trim();
    let deadline = dateInput.value;

    if (task === "") {
        alert("Please enter a study task");
        return;
    }

    tasks.push({
        task: task,
        deadline: deadline,
        completed: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";
    dateInput.value = "";

    displayTasks();
}
// Display Tasks
function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    let completedCount = 0;

    tasks.forEach((taskObj, index) => {

        if (taskObj.completed) {
            completedCount++;
        }

        let li = document.createElement("li");

        li.innerHTML = `
            <strong>${taskObj.task}</strong><br>
            Deadline: ${taskObj.deadline || "Not Set"}<br><br>

            <button onclick="completeTask(${index})">
                ${taskObj.completed ? "Completed ✓" : "Done"}
            </button>

            <button onclick="deleteTask(${index})">
                Delete
            </button>
        `;

        if (taskObj.completed) {
            li.style.backgroundColor = "#d4edda";
        }

        taskList.appendChild(li);
    });

    updateProgress(completedCount);
}

// Complete Task
function completeTask(index) {

    tasks[index].completed = true;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

// Delete Task
function deleteTask(index) {

    tasks.splice(index, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

// Update Progress Bar
function updateProgress(completedCount) {

    let progressBar =
        document.getElementById("progressBar");

    let progressText =
        document.getElementById("progressText");

    let percentage = 0;

    if (tasks.length > 0) {
        percentage =
            (completedCount / tasks.length) * 100;
    }

    progressBar.value = percentage;

    progressText.innerText =
        Math.round(percentage) + "% Completed";
}

// Dark Mode
function toggleDarkMode() {

    document.body.classList.toggle("dark");
}