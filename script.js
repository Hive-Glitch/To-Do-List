const taskInput = document.getElementById('taskInput');
const dueDateInput = document.getElementById('dueDateInput');
const taskCategory = document.getElementById('taskCategory');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

function getCategoryIcon(category) {
    switch (category) {
        case 'work': return 'fas fa-briefcase';
        case 'study': return 'fas fa-book';
        case 'personal': return 'fas fa-user';
        case 'health': return 'fas fa-heartbeat';
        default: return 'fas fa-tasks'; 
    }
}

function renderTask(task) {
    const li = document.createElement('li');
    li.dataset.id = task.id; 
    li.classList.add(`task-category-${task.category}`); 

    if (task.completed) {
        li.classList.add('completed');
    }

    const dueDateDisplay = task.dueDate
        ? `<p><i class="far fa-calendar-alt"></i> ${new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>`
        : `<p><i class="far fa-calendar-alt"></i> No Due Date</p>`;

    li.innerHTML = `
        <div class="task-icon">
            <i class="${getCategoryIcon(task.category)}"></i>
        </div>
        <div class="task-content">
            <h3>${task.text}</h3>
            ${dueDateDisplay}
        </div>
        <div class="task-actions">
            <button class="check-btn" aria-label="Mark as complete">
                <i class="${task.completed ? 'fas fa-check-circle' : 'far fa-circle'}"></i>
            </button>
            <button class="delete-btn" aria-label="Delete task">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
    `;

    taskList.appendChild(li);
}

function addTask() {
    const taskText = taskInput.value.trim();
    const dueDate = dueDateInput.value;
    const category = taskCategory.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(), 
        text: taskText,
        dueDate: dueDate,
        category: category,
        completed: false
    };

    renderTask(newTask); 
    saveTasksToLocalStorage(newTask); 


    taskInput.value = "";
    dueDateInput.value = "";
    taskCategory.value = "general"; 
}

addTaskBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

taskList.addEventListener('click', function(event) {
    const clickedElement = event.target;
    const li = clickedElement.closest('li'); 

    if (!li) return; 

    const taskId = parseInt(li.dataset.id);

    if (clickedElement.closest('.check-btn')) {
        li.classList.toggle('completed');
       
        const checkIcon = clickedElement.closest('.check-btn').querySelector('i');
        if (li.classList.contains('completed')) {
            checkIcon.classList.remove('far', 'fa-circle');
            checkIcon.classList.add('fas', 'fa-check-circle');
        } else {
            checkIcon.classList.remove('fas', 'fa-check-circle');
            checkIcon.classList.add('far', 'fa-circle');
        }
        updateTaskCompletionInLocalStorage(taskId, li.classList.contains('completed'));
    }

    if (clickedElement.closest('.delete-btn')) {
        taskList.removeChild(li); 
        deleteTaskFromLocalStorage(taskId); 
    }
});

function getTasksFromLocalStorage() {
    const tasks = localStorage.getItem('tasks');
    return tasks ? JSON.parse(tasks) : [];
}

function saveTasksToLocalStorage(newTask) {
    const tasks = getTasksFromLocalStorage();
    tasks.push(newTask);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateTaskCompletionInLocalStorage(id, completed) {
    let tasks = getTasksFromLocalStorage();
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: completed } : task
    );
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function deleteTaskFromLocalStorage(id) {
    let tasks = getTasksFromLocalStorage();
    tasks = tasks.filter(task => task.id !== id);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = getTasksFromLocalStorage();
    tasks.forEach(task => renderTask(task));
}

document.addEventListener('DOMContentLoaded', loadTasks);