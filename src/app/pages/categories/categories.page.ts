import { Component, OnInit } from '@angular/core';
import { CategoryService } from 'src/app/core/services/category.service';
import { Category } from 'src/app/core/models/category.model';
import { IonicModule } from '@ionic/angular';


import { CategoryItemComponent } from '../../shared/components/category-item/category-item.component'; // Ajusta la ruta si es necesario
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.page.html',
  styleUrls: ['./categories.page.scss'],
  standalone: true,


    imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    //CategoryItemComponent // Si usas <app-category-item>
  ]
})
export class CategoriesPage implements OnInit {

  categories: Category[] = [];
  newCategoryName = '';

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categories = this.categoryService.getCategories();
  }

  addCategory(): void {
    if (this.newCategoryName.trim()) {
      this.categoryService.addCategory(this.newCategoryName);
      this.newCategoryName = '';
      this.loadCategories();
    }
  }

  editCategory(category: Category): void {
    const updatedName = prompt('Edit category name:', category.name);
    if (updatedName && updatedName.trim()) {
      this.categoryService.updateCategory({
        ...category,
        name: updatedName
      });
      this.loadCategories();
    }
  }

  deleteCategory(category: Category): void {
    if (confirm('Are you sure you want to delete this category?')) {
      this.categoryService.deleteCategory(category.id);
      this.loadCategories();
    }
  } 
}