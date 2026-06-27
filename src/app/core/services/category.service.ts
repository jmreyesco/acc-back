import { Injectable } from '@angular/core';
import { Category } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private categories: Category[] = [];

  constructor() {
    this.loadCategories();
  }

  private loadCategories(): void {
    const storedCategories = localStorage.getItem('categories');
    this.categories = storedCategories ? JSON.parse(storedCategories) : [];
  }

  private saveCategories(): void {
    localStorage.setItem('categories', JSON.stringify(this.categories));
  }

  getCategories(): Category[] {
    //return this.categories;
     return [...this.categories];
  }


addCategory(name: string): void {
  const newCategory: Category = {
    id: this.generateId(),
    name
  };
  this.categories.push(newCategory);
  this.saveCategories();
}


editCategory(id: number, name: string): void {
  const category = this.categories.find(cat => cat.id === id);
  if (category) {
    category.name = name;
    this.saveCategories();
  }
}

deleteCategory(id: number): void {
  this.categories = this.categories.filter(cat => cat.id !== id);
  this.saveCategories();
}


  // private generateId(): number {
  //   return Math.floor(Math.random() * 100000);
  // }


  private generateId(): number {
  return this.categories.length > 0
    ? Math.max(...this.categories.map(c => c.id)) + 1
    : 1;
}


 updateCategory(updatedCategory: Category): void {
  const index = this.categories.findIndex(c => c.id === updatedCategory.id);
  if (index > -1) {
    this.categories[index] = {
      ...this.categories[index],
      ...updatedCategory
    };
    this.saveCategories();
  }
}


  
}