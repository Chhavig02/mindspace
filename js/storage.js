/**
 * Storage.js - LocalStorage Management
 * Handles tasks and persistence
 */

const Storage = {
    saveTasks: function(tasks) {
        localStorage.setItem('mindspace_tasks', JSON.stringify(tasks));
    },
    getTasks: function() {
        const tasks = localStorage.getItem('mindspace_tasks');
        return tasks ? JSON.parse(tasks) : [];
    },
    saveSessionCount: function(count) {
        localStorage.setItem('mindspace_sessions', count);
    },
    getSessionCount: function() {
        return parseInt(localStorage.getItem('mindspace_sessions')) || 0;
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const todoAdd = document.getElementById('todo-add');
    const todoList = document.getElementById('todo-list');
    const taskPercent = document.getElementById('task-percent');
    const taskProgress = document.getElementById('task-progress');

    let tasks = Storage.getTasks();

    function renderTasks() {
        todoList.innerHTML = '';
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = task.completed ? 'completed' : '';
            li.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${index})">
                    <span>${task.text}</span>
                </div>
                <i class="fas fa-trash delete-todo" onclick="deleteTask(${index})"></i>
            `;
            todoList.appendChild(li);
        });
        updateStats();
    }

    function updateStats() {
        if (tasks.length === 0) {
            taskPercent.innerText = '0%';
            taskProgress.style.width = '0%';
            return;
        }
        const completed = tasks.filter(t => t.completed).length;
        const percent = Math.round((completed / tasks.length) * 100);
        taskPercent.innerText = `${percent}%`;
        taskProgress.style.width = `${percent}%`;
    }

    window.toggleTask = function(index) {
        tasks[index].completed = !tasks[index].completed;
        Storage.saveTasks(tasks);
        renderTasks();
    };

    window.deleteTask = function(index) {
        tasks.splice(index, 1);
        Storage.saveTasks(tasks);
        renderTasks();
    };

    if (todoAdd) {
        todoAdd.addEventListener('click', () => {
            const text = todoInput.value.trim();
            if (text) {
                tasks.push({ text, completed: false });
                Storage.saveTasks(tasks);
                todoInput.value = '';
                renderTasks();
            }
        });
    }

    // New Quote logic
    const quotes = [
        "Your mental health is a priority. Your happiness is an essential. Your self-care is a necessity.",
        "You don't have to see the whole staircase, just take the first step.",
        "The best time to plant a tree was 20 years ago. The second best time is now.",
        "Productivity is being able to do things that you were never able to do before.",
        "It is not the mountain we conquer, but ourselves.",
        "Slow progress is still progress."
    ];

    const quoteBtn = document.getElementById('new-quote');
    const quoteText = document.getElementById('daily-quote');

    if (quoteBtn) {
        quoteBtn.addEventListener('click', () => {
            const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
            quoteText.style.opacity = 0;
            setTimeout(() => {
                quoteText.innerText = `"${randomQuote}"`;
                quoteText.style.opacity = 1;
            }, 300);
        });
    }

    // Breathing Logic
    const breathingBtn = document.getElementById('start-breathing');
    const circle = document.querySelector('.circle');
    let isBreathing = false;

    if (breathingBtn) {
        breathingBtn.addEventListener('click', () => {
            if (isBreathing) return;
            isBreathing = true;
            breathingBtn.innerText = 'Breathe in...';
            circle.classList.add('expand');
            
            setTimeout(() => {
                breathingBtn.innerText = 'Hold...';
                setTimeout(() => {
                    breathingBtn.innerText = 'Breathe out...';
                    circle.classList.remove('expand');
                    setTimeout(() => {
                        breathingBtn.innerText = 'Start Breathing';
                        isBreathing = false;
                    }, 4000);
                }, 2000);
            }, 4000);
        });
    }

    renderTasks();
});
