import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { TasksService } from '../tasks.service';
import { type Task } from '../task/task.model';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent implements OnInit {
  @Input({ required: true }) userId!: string;
  @Input() task?: Task;
  @Output() closeDialog = new EventEmitter<void>();
  enteredTitle = '';
  enteredSummary = '';
  enteredDate = '';
  private tasksService = inject(TasksService);

  ngOnInit() {
    if (!this.task) {
      return;
    }

    this.enteredTitle = this.task.title;
    this.enteredSummary = this.task.summary;
    this.enteredDate = this.task.dueDate;
  }

  get dialogTitle() {
    return this.task ? 'Edit Task' : 'Add Task';
  }

  get submitButtonLabel() {
    return this.task ? 'Save' : 'Create';
  }

  onCancelDialog() {
    this.closeDialog.emit();
  }

  onSubmit(form: NgForm) {
    if (form.invalid) {
      return;
    }

    const taskData = {
      title: this.enteredTitle,
      summary: this.enteredSummary,
      date: this.enteredDate,
    };

    if (this.task) {
      this.tasksService.updateTask(this.task.id, taskData);
    } else {
      this.tasksService.addTask(taskData, this.userId);
    }

    this.closeDialog.emit();
  }
}
