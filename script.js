// Select DOM elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");


// Function to add a new task
addBtn.addEventListener("click", function () {
    
    const taskText = taskInput.value.trim();

    // Validate empty input
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create <li> for the task
    const li = document.createElement("li");

    // Create text span
    const span = document.createElement("span");
    span.textContent = taskText;

    // Create Complete button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.classList.add("btn", "completeBtn");

    // Create Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("btn", "deleteBtn");

    // Append everything into <li>
    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    // Add <li> to <ul>
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";

    // Event Listeners for Action Buttons

    // Complete Task
    completeBtn.addEventListener("click", function () {
        span.classList.toggle("completed");
    });

    // Delete Task
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });
});