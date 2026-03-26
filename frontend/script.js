class TodoApp {
    constructor() {
        this.elements = {
            taskInput: document.getElementById('taskInput'),
            taskList: document.getElementById('taskList'),
            addBtn: document.getElementById('addBtn'),
            filterBtns: document.querySelectorAll('.filter-btn'),
            emptyState: document.getElementById('emptyState'),
            confirmModal: document.getElementById('confirmModal'),
            confirmYes: document.getElementById('confirmYes'),
            confirmNo: document.getElementById('confirmNo'),
            allCount: document.getElementById('allCount'),
            activeCount: document.getElementById('activeCount'),
            completedCount: document.getElementById('completedCount'),
        };

        this.currentFilter = 'all';
        this.taskToDelete = null;
        this.apiUrl = 'http://localhost:3000/api';
        this.tasks = {}; // Store tasks by ID
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadTasks();
    }

    bindEvents() {
        this.elements.addBtn.addEventListener('click', () => this.handleAddTask());
        this.elements.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleAddTask();
        });

        this.elements.taskList.addEventListener('click', (e) => this.handleTaskListClick(e));

        this.elements.confirmYes.addEventListener('click', () => this.confirmDelete());
        this.elements.confirmNo.addEventListener('click', () => this.cancelDelete());

        this.elements.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => this.handleFilterClick(btn));
        });
    }

    handleAddTask() {
        const taskText = this.elements.taskInput.value.trim();
        if (!taskText) {
            return;
        }

        this.createTaskAPI(taskText);
        this.elements.taskInput.value = '';
    }

    async createTaskAPI(text) {
        try {
            const response = await fetch(`${this.apiUrl}/tasks`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ text })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || `Server error: ${response.status}`);
            }

            const task = await response.json();
            this.tasks[task.id] = task;
            this.renderTasks();
        } catch (error) {
            console.error('Error creating task:', error);
            console.warn('API URL being used:', this.apiUrl);
            alert(`Failed to add task: ${error.message}`);
        }
    }

    addTask(text, completed = false) {
        const li = this.createTaskElement(text, completed);
        this.elements.taskList.appendChild(li);
    }

    createTaskElement(text, completed, taskId) {
        const li = document.createElement('li');
        if (completed) li.classList.add('completed');
        li.dataset.taskId = taskId;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.classList.add('task-checkbox');
        checkbox.checked = completed;

        const span = document.createElement('span');
        span.textContent = text;

        const deleteBtn = document.createElement('button');
        deleteBtn.innerHTML = "<i class='fa-solid fa-trash'></i>";
        deleteBtn.classList.add('delete-btn');

        li.append(checkbox, span, deleteBtn);
        return li;
    }

    handleTaskListClick(e) {
        const target = e.target;

        if (target.classList.contains('task-checkbox')) {
            this.toggleTask(target.parentElement);
        } else if (target.classList.contains('delete-btn') || target.closest('.delete-btn')) {
            const taskItem = target.closest('li');
            this.showDeleteConfirmation(taskItem);
        }
    }

    toggleTask(taskElement) {
        const taskId = taskElement.dataset.taskId;
        const isCompleted = !taskElement.classList.contains('completed');
        
        this.updateTaskAPI(taskId, isCompleted);
    }

    async updateTaskAPI(taskId, completed) {
        try {
            const response = await fetch(`${this.apiUrl}/tasks/${taskId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ completed })
            });

            if (!response.ok) {
                throw new Error('Failed to update task');
            }

            this.tasks[taskId].completed = completed;
            this.renderTasks();
        } catch (error) {
            console.error('Error updating task:', error);
            alert('Failed to update task');
        }
    }

    showDeleteConfirmation(taskElement) {
        this.taskToDelete = taskElement;
        this.elements.confirmModal.style.display = 'flex';
    }

    confirmDelete() {
        if (this.taskToDelete) {
            const taskId = this.taskToDelete.dataset.taskId;
            this.deleteTaskAPI(taskId);
            this.taskToDelete = null;
        }
        this.hideModal();
    }

    async deleteTaskAPI(taskId) {
        try {
            const response = await fetch(`${this.apiUrl}/tasks/${taskId}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Failed to delete task');
            }

            delete this.tasks[taskId];
            this.renderTasks();
        } catch (error) {
            console.error('Error deleting task:', error);
            alert('Failed to delete task');
        }
    }

    cancelDelete() {
        this.taskToDelete = null;
        this.hideModal();
    }

    hideModal() {
        this.elements.confirmModal.style.display = 'none';
    }

    handleFilterClick(btn) {
        this.elements.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentFilter = btn.getAttribute('data-filter');
        this.applyFilter();
    }

    applyFilter() {
        const taskElements = this.elements.taskList.querySelectorAll('li');

        taskElements.forEach(taskElement => {
            const isCompleted = taskElement.classList.contains('completed');
            let shouldShow = true;

            if (this.currentFilter === 'active') {
                shouldShow = !isCompleted;
            } else if (this.currentFilter === 'completed') {
                shouldShow = isCompleted;
            }

            taskElement.style.display = shouldShow ? 'flex' : 'none';
        });

        this.updateEmptyState();
    }

    updateUI() {
        this.updateCounts();
        this.applyFilter();
    }

    updateCounts() {
        const allTasks = Object.values(this.tasks);
        const activeTasks = allTasks.filter(task => !task.completed);
        const completedTasks = allTasks.filter(task => task.completed);

        this.elements.allCount.textContent = allTasks.length;
        this.elements.activeCount.textContent = activeTasks.length;
        this.elements.completedCount.textContent = completedTasks.length;

        this.updateEmptyState();
    }

    updateEmptyState() {
        const tasks = Object.values(this.tasks);
        this.elements.emptyState.classList.toggle('hidden', tasks.length > 0);
    }

    getAllTasks() {
        return Array.from(this.elements.taskList.querySelectorAll('li'));
    }

    getActiveTasks() {
        return Object.values(this.tasks).filter(task => !task.completed);
    }

    getCompletedTasks() {
        return Object.values(this.tasks).filter(task => task.completed);
    }

    async loadTasks() {
        try {
            const response = await fetch(`${this.apiUrl}/tasks`);
            
            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const tasksArray = await response.json();
            this.tasks = {};
            
            tasksArray.forEach(task => {
                this.tasks[task.id] = task;
            });

            this.renderTasks();
        } catch (error) {
            console.error('Error loading tasks:', error);
            console.warn('Attempted to load from:', `${this.apiUrl}/tasks`);
        }
    }

    renderTasks() {
        this.elements.taskList.innerHTML = '';
        
        Object.values(this.tasks).forEach(task => {
            const li = this.createTaskElement(task.text, task.completed, task.id);
            this.elements.taskList.appendChild(li);
        });

        this.updateUI();
    }
}

document.addEventListener('DOMContentLoaded', () => new TodoApp()); 
