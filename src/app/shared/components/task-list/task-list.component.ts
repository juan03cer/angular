import { Component, input, output } from '@angular/core';
import { ITask } from '../../../core/interfaces';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.component.html',
})
export class TaskListComponent {
  // Define variables to hold the task and the list of tasks
  outputTaskID = output<number>();
  tasks = input.required<ITask[]>();

  // Define a method to delete a task from the list

  deleteTask(id: number) {
    this.outputTaskID.emit(id);
  }
}