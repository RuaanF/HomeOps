import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { Task, TaskDomain } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly storageKey = 'homeops_tasks';
  private readonly tasksSubject = new BehaviorSubject<Task[]>(this.loadInitialTasks());
  readonly tasks$ = this.tasksSubject.asObservable();

  get tasks(): Task[] {
    return this.tasksSubject.value;
  }

  addTask(task: Omit<Task, 'id'>): void {
    const newTask: Task = { ...task, id: this.generateId() };
    this.updateTasks([...this.tasks, newTask]);
  }

  updateTask(updated: Task): void {
    this.updateTasks(
      this.tasks.map(task => (task.id === updated.id ? { ...task, ...updated } : task))
    );
  }

  deleteTask(id: number): void {
    this.updateTasks(this.tasks.filter(task => task.id !== id));
  }

  reset(): void {
    this.updateTasks(this.defaultTasks());
  }

  filterByDomain(domain?: TaskDomain): Task[] {
    return domain ? this.tasks.filter(task => task.domain === domain) : this.tasks;
  }

  private updateTasks(tasks: Task[]): void {
    this.tasksSubject.next(tasks);
    if (this.isBrowser()) {
      localStorage.setItem(this.storageKey, JSON.stringify(tasks));
    }
  }

  private loadInitialTasks(): Task[] {
    if (this.isBrowser()) {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        try {
          return JSON.parse(stored) as Task[];
        } catch {
          /* ignore corrupted storage */
        }
      }
    }

    return this.defaultTasks();
  }

  private generateId(): number {
    return this.tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;
  }

  private defaultTasks(): Task[] {
    return [
      {
        id: 1,
        title: 'Review family calendar',
        domain: 'Family',
        priority: 'Medium',
        dueDate: new Date().toISOString().slice(0, 10),
        status: 'Pending'
      },
      {
        id: 2,
        title: 'Plan Ark Holdings weekly priorities',
        domain: 'Business',
        priority: 'High',
        dueDate: new Date().toISOString().slice(0, 10),
        status: 'In Progress'
      },
      {
        id: 3,
        title: 'Book trainer session',
        domain: 'Fitness',
        priority: 'Low',
        dueDate: new Date(Date.now() + 2 * 24 * 3600 * 1000).toISOString().slice(0, 10),
        status: 'Pending'
      }
    ];
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined';
  }
}
