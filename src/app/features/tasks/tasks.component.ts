import { DatePipe, NgFor, NgIf } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';

import { TaskDomain, Task } from '../../core/models/task.model';
import { TaskService } from '../../core/services/task.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [ReactiveFormsModule, NgFor, NgIf, DatePipe],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  private readonly fb = inject(FormBuilder);
  private readonly taskService = inject(TaskService);

  readonly domains: (TaskDomain | 'All')[] = ['All', 'Personal', 'Business', 'Family', 'Fitness'];
  readonly statusOptions: Task['status'][] = ['Pending', 'In Progress', 'Completed'];
  readonly priorityOptions: Task['priority'][] = ['Low', 'Medium', 'High'];

  readonly selectedDomain = signal<TaskDomain | 'All'>('All');
  readonly editingTaskId = signal<number | null>(null);

  readonly tasks = toSignal(this.taskService.tasks$, { initialValue: this.taskService.tasks });

  readonly filteredTasks = computed(() => {
    const domain = this.selectedDomain();
    const tasks = this.tasks();
    return domain === 'All' ? tasks : tasks.filter(task => task.domain === domain);
  });

  readonly taskForm = this.fb.nonNullable.group({
    title: ['', Validators.required],
    domain: ['Personal' as TaskDomain, Validators.required],
    priority: ['Medium' as Task['priority'], Validators.required],
    dueDate: [this.todayISO(), Validators.required],
    status: ['Pending' as Task['status'], Validators.required]
  });

  get isEditing(): boolean {
    return this.editingTaskId() !== null;
  }

  selectDomain(domain: TaskDomain | 'All'): void {
    this.selectedDomain.set(domain);
  }

  startEdit(task: Task): void {
    this.editingTaskId.set(task.id);
    this.taskForm.setValue({
      title: task.title,
      domain: task.domain,
      priority: task.priority,
      dueDate: task.dueDate,
      status: task.status
    });
  }

  cancelEdit(): void {
    this.editingTaskId.set(null);
    this.taskForm.reset({
      title: '',
      domain: 'Personal',
      priority: 'Medium',
      dueDate: this.todayISO(),
      status: 'Pending'
    });
  }

  removeTask(id: number): void {
    this.taskService.deleteTask(id);
    if (this.editingTaskId() === id) {
      this.cancelEdit();
    }
  }

  updateStatus(task: Task, status: Task['status']): void {
    this.taskService.updateTask({ ...task, status });
  }

  saveTask(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const value = this.taskForm.getRawValue();

    if (this.isEditing) {
      this.taskService.updateTask({
        id: this.editingTaskId()!,
        ...value
      });
    } else {
      this.taskService.addTask(value);
    }

    this.cancelEdit();
  }

  private todayISO(): string {
    return new Date().toISOString().slice(0, 10);
  }
}
