import { Component, signal } from '@angular/core';
import { ITask } from '../../core/interfaces';

@Component({
  selector: 'app-data-binding-page',
  imports: [],
  templateUrl: './data-binding-page.component.html',
})
export class DataBindingPageComponent {

  // Define variables to hold the task and the list of tasks
  title = 'Data Binding Page';
  text_field = signal('');
  errorMessage= signal('');
  task = signal<ITask[]>([]);


  // Define a method to add a task to the list
  resetTask() {
    this.text_field.set('');
    this.errorMessage.set('');
  }

  // Define a method to delete a task from the list
  deleteTask(id: number) {
    this.task.update((tasks) => tasks.filter((task) => task.id !== id));
  }

  // Define a method to update a task in the list
  addTask() {

    if (!this.text_field().trim()) {
      this.errorMessage.set('The task name is required');
      return;
    }

    const newTask: ITask = {
      id: this.task().length + 1,
      name: this.text_field(),
    };
    
    this.task.update((tasks) => [...tasks, newTask]);
    this.resetTask();
  }
 }
