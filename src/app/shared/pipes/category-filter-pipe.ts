// import { Pipe, PipeTransform } from '@angular/core';
// import { Task } from '../../core/models/task.model';

// @Pipe({
//   name: 'categoryFilter'
// })
// export class CategoryFilterPipe implements PipeTransform {
//   transform(tasks: Task[], categoryId: number): Task[] {
//     if (!tasks || !categoryId) {
//       return tasks;
//     }
//     return tasks.filter(task => task.categoryId === categoryId);
//   }
// }