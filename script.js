const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addbtn');
const taskList = document.getElementById('taskList');

let tasks = [{ text: 'item 1', completed: false }];
let editIndex = null;

function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `flex items-center justify-between bg-gray-50 p-3 rounded-lg ${task.completed ? 'opacity-60' : ''}`;

        const span = document.createElement('span');
        span.textContent = task.text;
        span.className = `flex-1 cursor-pointer ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`;
        span.addEventListener('click', () => toggleComplete(index));

        const btnGroup = document.createElement('div');
        btnGroup.className = 'flex gap-2';

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.className = 'px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition';
        editBtn.addEventListener('click', () => editTask(index));

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.className = 'px-3 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600 transition';
        delBtn.addEventListener('click', () => deleteTask(index));

        btnGroup.append(editBtn, delBtn);
        li.append(span, btnGroup);
        taskList.appendChild(li);
    });
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function editTask(index) {
    taskInput.value = tasks[index].text;
    taskInput.focus();
    editIndex = index;
    addBtn.textContent = 'Save';
    addBtn.className = 'px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition';
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function addTask(e) {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (!text) return;

    if (editIndex !== null) {
        tasks[editIndex].text = text;
        editIndex = null;
        addBtn.textContent = 'Add';
        addBtn.className = 'bg-violet-500 text-white px-4 py-2 rounded-lg hover:bg-violet-600 transition';
    } else {
        tasks.push({ text, completed: false });
    }

    taskInput.value = '';
    renderTasks();
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') {
        e.preventDefault();
        addTask(e);
    }
});

renderTasks();
