import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../core/services/task.service';
import { CategoryService } from '../../core/services/category.service';
import { Task } from '../../core/models/task.model';
import { Category } from '../../core/models/category.model';

import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.page.html',
  styleUrls: ['./task-detail.page.scss'],
  standalone: true,
      imports: [
    IonicModule,
    CommonModule,
    FormsModule
  ]
})
export class TaskDetailPage implements OnInit {
  task: Task = {
    id: 0,
    title: '',
    description: '',
    completed: false,
    categoryId: 0,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  categories: Category[] = [];
  isEditMode = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService,
    private categoryService: CategoryService
  ) {}

  ngOnInit() {
    const taskId = Number(this.route.snapshot.paramMap.get('id'));
    this.categories = this.categoryService.getCategories();

    if (taskId) {
      const foundTask = this.taskService.getTaskById(taskId);
      if (foundTask) {
        this.task = { ...foundTask };
        this.isEditMode = true;
      }
    }
  }

    loadCategories() {
    this.categories = this.categoryService.getCategories(); // Carga categorías para el select
  }

  onSubmit() {
    if (this.isEditMode) {
      this.task.updatedAt = new Date();
      this.taskService.updateTask(this.task);
    } else {
      // Generar un ID único
      this.task.id = this.taskService.getNextId();
      this.task.createdAt = new Date();
      this.task.updatedAt = new Date();
      this.taskService.addTask(this.task);
    }
    this.router.navigate(['/tasks']);
  }


  openAddCategories(){
    this.router.navigate(['/categories']);
  }

  onDelete() {
    if (this.isEditMode && this.task.id) {
      this.taskService.deleteTask(this.task.id);
      this.router.navigate(['/tasks']);
    }
  }
}