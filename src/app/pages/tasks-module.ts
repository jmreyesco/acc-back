import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TasksPage } from './tasks/tasks.page';
import { RouterModule, Routes } from '@angular/router';

import { TasksPageRoutingModule } from './task-routing.module';


@NgModule({
  imports: [
    TasksPageRoutingModule,
    CommonModule,
    TasksPage
  ],

})
export class TasksModule { }
