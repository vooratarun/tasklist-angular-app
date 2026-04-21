import { Component, Input } from '@angular/core';

import { TaskComponent } from './task/task.component';
import { NewTaskComponent } from './new-task/new-task.component';
import { TasksService } from './tasks.service';
import { type Task } from './task/task.model';

@Component({
  selector: 'app-tasks',
  standalone: true,
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
  imports: [TaskComponent, NewTaskComponent],
})
export class TasksComponent {
  @Input({ required: true }) userId!: string;
  @Input({ required: true }) name!: string;
  showAddTaskDialog = false;
  taskToEdit?: Task;

  constructor(private tasksService: TasksService) {

    console.log("tasks component called");
  }

  get selectedUserTasks() {
    return this.tasksService.getUserTasks(this.userId);
  }

  onStartAddTask() {
    this.taskToEdit = undefined;
    this.showAddTaskDialog = true;
  }

  onStartEditTask(task: Task) {
    this.taskToEdit = task;
    this.showAddTaskDialog = true;
  }

  onCloseAddTask() {
    this.showAddTaskDialog = false;
    this.taskToEdit = undefined;
  }
}
