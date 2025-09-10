// Array to store tasks
let tasks = [];

// Simple theme management
let isNightMode = false;

// Function to toggle theme
function toggleTheme() {
    const body = document.body;
    const icon = document.querySelector('.theme-toggle i');

    isNightMode = !isNightMode;

    if (isNightMode) {
        body.classList.add('night-mode');
        body.classList.remove('day-mode');
        icon.className = 'fas fa-sun';
    } else {
        body.classList.add('day-mode');
        body.classList.remove('night-mode');
        icon.className = 'fas fa-moon';
    }

    // Save theme preference
    localStorage.setItem('isNightMode', isNightMode);
}

// Load saved theme
function loadTheme() {
    const saved = localStorage.getItem('isNightMode');
    if (saved === 'true') {
        isNightMode = true;
        toggleTheme();
    } else {
        isNightMode = false;
        document.body.classList.add('day-mode');
    }
}

// Load theme when page loads
document.addEventListener('DOMContentLoaded', loadTheme);

// Function to add a new task
function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskValue = taskInput.value.trim();

    if (taskValue) {
        const task = {
            text: taskValue,
            completed: false
        };
        tasks.push(task);
        taskInput.value = '';
        displayTasks();
    } else {
        alert('Please enter a task.');
    }
}

// Function to handle Enter key press
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        addTask();
    }
}

// Function to display tasks
function displayTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.textContent = 'No tasks yet. Add one above!';
        emptyMessage.className = 'empty-message';
        taskList.appendChild(emptyMessage);
        return;
    }

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        // Create checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.onchange = () => toggleTask(index);

        // Create task text
        const taskText = document.createElement('span');
        taskText.textContent = task.text;
        taskText.className = 'task-text';
        taskText.ondblclick = () => editTask(index);

        // Create complete button
        const completeButton = document.createElement('button');
        completeButton.textContent = task.completed ? 'Undo' : 'Complete';
        completeButton.className = 'complete-btn';
        completeButton.onclick = () => toggleTask(index);

        // Create edit button
        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.className = 'edit-btn';
        editButton.onclick = () => editTask(index);

        // Create remove button
        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';
        removeButton.className = 'remove-btn';
        removeButton.onclick = () => removeTask(index);

        // Add elements to list item
        li.appendChild(checkbox);
        li.appendChild(taskText);
        li.appendChild(completeButton);
        li.appendChild(editButton);
        li.appendChild(removeButton);
        taskList.appendChild(li);
    });
}

// Function to toggle task completion
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    displayTasks();
}

// Function to edit a task
function editTask(index) {
    const newText = prompt('Edit task:', tasks[index].text);
    if (newText !== null && newText.trim() !== '') {
        tasks[index].text = newText.trim();
        displayTasks();
    }
}

// Function to remove a task
function removeTask(index) {
    if (confirm('Are you sure you want to remove this task?')) {
        tasks.splice(index, 1);
        displayTasks();
    }
}

// Function to clear all tasks
function clearAllTasks() {
    if (tasks.length > 0) {
        if (confirm('Are you sure you want to remove all tasks?')) {
            tasks = [];
            displayTasks();
        }
    } else {
        alert('No tasks to clear.');
    }
}
