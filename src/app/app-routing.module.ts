import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [

  {
    path: '',
    redirectTo: 'tasks',
    pathMatch: 'full'
  },
  {
    path: 'tasks',
    loadChildren: () => import('./pages/tasks-module').then( m => m.TasksModule)
  },
  {
    path: 'categories',
    loadChildren: () => import('./pages/categories-module').then( m => m.CategoriesModule)
  },
  {
    path: 'task-detail',
    loadChildren: () => import('./pages/task-detail-module').then( m => m.TaskDetailModule)
  },

    {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  }


  
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
