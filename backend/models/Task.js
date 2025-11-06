const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, '../data/tasks.json');

class TaskModel {
  constructor() {
    this.tasks = [];
    this.currentId = 1;
    this.loadTasks();
  }

  loadTasks() {
    try {
      if (fs.existsSync(dataFile)) {
        const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
        this.tasks = data.tasks || [];
        this.currentId = data.currentId || 1;
      }
    } catch (error) {
      this.tasks = [];
      this.currentId = 1;
    }
  }

  saveTasks() {
    const dataDir = path.dirname(dataFile);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    
    const data = {
      tasks: this.tasks,
      currentId: this.currentId
    };
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
  }

  getAllTasks(filters = {}) {
    let filteredTasks = [...this.tasks];

    if (filters.status) {
      filteredTasks = filteredTasks.filter(task => task.status === filters.status);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filteredTasks = filteredTasks.filter(task => 
        task.title.toLowerCase().includes(searchLower)
      );
    }

    return filteredTasks;
  }

  createTask(title, description) {
    const newTask = {
      id: this.currentId++,
      title: title.trim(),
      description: description.trim(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    this.tasks.push(newTask);
    this.saveTasks();
    return newTask;
  }

  updateTaskStatus(id, status) {
    const task = this.tasks.find(t => t.id === parseInt(id));
    if (task) {
      task.status = status;
      task.updatedAt = new Date().toISOString();
      this.saveTasks();
    }
    return task;
  }
}

module.exports = new TaskModel();