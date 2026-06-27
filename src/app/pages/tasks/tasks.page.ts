import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { TaskService } from 'src/app/core/services/task.service';
import { CategoryService } from 'src/app/core/services/category.service';

import { Task } from 'src/app/core/models/task.model';
import { Category } from 'src/app/core/models/category.model';

import { Router } from '@angular/router'; // Añade esta línea si no existe


@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule
  ],
  templateUrl: './tasks.page.html',
  styleUrls: ['./tasks.page.scss'],
})
export class TasksPage  {

  tasks: Task[] = [];
  categories: Category[] = [];
  filteredTasks: Task[] = [];

  selectedCategoryId: number | null = null;
  searchTerm: string = '';

  constructor(
    private taskService: TaskService,
    private categoryService: CategoryService,
    private router: Router // Añade Router al constructor
  ) {}

  // ngOnInit(): void {
  //   this.loadTasks();
  //   this.loadCategories();
  //   this.filterTasks();
  // }


  
ionViewWillEnter(): void {
  this.loadTasks();
  this.loadCategories();
  this.filterTasks();
}





  loadTasks(): void {
    this.tasks = this.taskService.getTasks();
  }

  loadCategories(): void {
    this.categories = this.categoryService.getCategories();
  }

  addTask(title: string, categoryId: number): void {
    if (!title) return;

    this.taskService.addTask({
      id: this.taskService.getNextId(),
      title,
      description: '',
      completed: false,
      categoryId,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    this.loadTasks();
    this.filterTasks();
  }

  completeTask(taskId: number): void {
    this.taskService.completeTask(taskId);
    this.loadTasks();
  }

  deleteTask(taskId: number): void {
    this.taskService.deleteTask(taskId);
    this.loadTasks();
    this.filterTasks();
  }



 updateTask(task: Task): void {
  task.updatedAt = new Date();
  this.taskService.updateTask(task);
  this.loadTasks();
  this.filterTasks();
}


  getCategoryName(categoryId: number): string {
    const category = this.categories.find(cat => cat.id === categoryId);
    return category?.name ?? '';
  }

  // 🔜 futuros modales
 openAddTaskModal(): void {
  this.router.navigate(['/task-detail']); // Navega a la página de detalle para agregar nueva tarea
}

  openEditTaskModal(task: Task): void {}



  filterTasks(): void {
  this.filteredTasks = this.tasks.filter(task => {

    const matchesSearch =
      task.title.toLowerCase().includes(this.searchTerm.toLowerCase());

    const matchesCategory =
      this.selectedCategoryId === null ||
      task.categoryId === this.selectedCategoryId;

    return matchesSearch && matchesCategory;
  });
}


}
