// Selecting elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Function to add a task
addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // 1. Create the <li> element
    const li = document.createElement('li');
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    
    // 2. Set the inner HTML (Task text + Delete button)
    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <button class="btn btn-danger btn-sm delete-btn">Delete</button>
    `;

    // 3. Toggle Complete (Strike-through) logic
    li.addEventListener('click', (e) => {
        if (e.target.classList.contains('task-text')) {
            e.target.classList.toggle('text-decoration-line-through');
            e.target.classList.toggle('text-muted');
        }
    });

    // 4. Delete Logic
    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        li.remove();
    });

    // 5. Append to the list and clear input
    taskList.appendChild(li);
    taskInput.value = "";
});