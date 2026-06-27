import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoriesPage } from './categories/categories.page';
import { from } from 'rxjs';

import {CategoriesPageRoutingModule} from './categories-routing.module'




@NgModule({
  
  imports: [
  CategoriesPageRoutingModule,
    CommonModule,
    CategoriesPage,
  ]
})
export class CategoriesModule { }
