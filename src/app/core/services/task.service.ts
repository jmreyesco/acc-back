import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';


@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [];

  constructor() {
    this.loadTasks();
  }

  private loadTasks(): void {
    const tasksJson = localStorage.getItem('tasks');
    this.tasks = tasksJson ? JSON.parse(tasksJson) : [];
  }

  private saveTasks(): void {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }


  public getTasks(): Task[] {
   // return this.tasks;
    return [...this.tasks];
  }

  public addTask(task: Task): void {
    this.tasks.push(task);
    this.saveTasks();
  }

 public completeTask(taskId: number): void {
  const task = this.tasks.find(t => t.id === taskId);
  if (task) {
    task.completed = true;
    this.saveTasks();
  }
}

  public deleteTask(taskId: number): void {
    this.tasks = this.tasks.filter(t => t.id !== taskId);
    this.saveTasks();
  }



  // public filterTasksByCategory(categoryId: number): Task[] {
  //   return this.tasks.filter(task => task.categoryId === categoryId);
  // }

  public filterTasksByCategory(categoryId?: number): Task[] {
  if (categoryId === undefined) {
    return this.tasks.filter(t => t.categoryId === undefined);
  }
  return this.tasks.filter(t => t.categoryId === categoryId);
}




    // ...existing code...
  public getTaskById(taskId: number): Task | undefined {
    return this.tasks.find(t => t.id === taskId);
  }
  
  // public updateTask(updatedTask: Task): void {
  //   const index = this.tasks.findIndex(t => t.id === updatedTask.id);
  //   if (index > -1) {
  //     this.tasks[index] = updatedTask;
  //     this.saveTasks();
  //   }
  // }

  public updateTask(updatedTask: Task): void {
  const index = this.tasks.findIndex(t => t.id === updatedTask.id);
  if (index > -1) {
    this.tasks[index] = {
      ...this.tasks[index],
      ...updatedTask,
      updatedAt: new Date()
    };
    this.saveTasks();
  }
}



  public getNextId(): number {
    return this.tasks.length > 0 ? Math.max(...this.tasks.map(t => t.id)) + 1 : 1;
  }

  
}