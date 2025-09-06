
let tasks = [];
let darkMode = false;
   
function addTask() {

     const input = document.getElementById('taskInput')
     const text = input.value.trim();
     if (text) {
        tasks.push({
            id: Date.now(),
            text: text,
            completed: false

        });
        input.value = '';
        renderTask();
        updateCounter();
     }
    }
     function toggleComplete(id) {
        for(let i = 0; i < tasks.length; i++) {
            if (tasks[i].id == id) {
                tasks[i].completed = !tasks[i].completed;
                break;
            }
        }
        renderTask();
     }
     function deleteTask(id) {
       if (confirm('Delete this task?')) {
        tasks = tasks.filter(task => task.id !== id);
        renderTask();
        updateCounter();
       }
     }
     function toggleTheme() {
        darkMode = !darkMode;
        document.body.classList.toggle('dark-mode');
     }

     function updateCounter() {
        document.getElementById('counter').textContent = tasks.length;
     }

     function renderTask() {
        const list = document.getElementById('taskList');
        console.log("TaskList element:",
        document.getElementById('taskList'))
        list.innerHTML = '';
        for (let i = 0; i< tasks.length; i++) {
            const task = tasks[i];
            const li = document.createElement('li');

            if (task.completed) {
                li.classList.add('completed');
            }

            li.innerHTML = `
            <span onclick="toggleComplete(${task.id})">${task.text}</span>
            <botton class="delete-btn" onclick="deleteTask(${task.id})">X</button>
            `;
            list.appendChild(li);
        
            }
     let count = 0;
     while (count < tasks.length) {
        console.log(`Task ${count + 1}: ${tasks[count].text}`);
       }
     }
     
     document.addEventListener("DOMContentLoaded", function() {
        document.getElementById('addBtn').addEventListener('click', addTask);
        document.getElementById('themeBtn').addEventListener('click', toggleTheme);

        document.getElementById('taskInput').addEventListener('keypress', function (e) {
            if (e.key === 'Enter'){ addTask();
        }
     });
    
        tasks = [
            {id: 1, text: "Learn JavaScript", completed: false},
            {id: 2, text: "Build a Project", completed: false}
        ];

        renderTask();
        updateCounter();
     });