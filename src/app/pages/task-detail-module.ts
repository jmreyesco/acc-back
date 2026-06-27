import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TaskDetailPage } from './task-detail/task-detail.page';
import { RouterModule, Routes } from '@angular/router';

import {TaskDetailPageRoutingModule} from './task-detail.routing.module'



@NgModule({
 
  imports: [
    CommonModule,
    TaskDetailPage,
    TaskDetailPageRoutingModule
  ],
  exports: [RouterModule]
})
export class TaskDetailModule { }
