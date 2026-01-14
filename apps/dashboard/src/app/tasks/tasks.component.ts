// apps/dashboard/src/app/tasks/tasks.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ✅ REQUIRED
import { HttpClient } from '@angular/common/http';

interface Task {
  id: number;
  title: string;
  description: string;
}

@Component({
  standalone: true,
  selector: 'app-tasks',
  imports: [
    CommonModule,
    FormsModule, // ✅ THIS FIXES ngModel
  ],
  template: `
    <h2 class="page-title">Tasks</h2>

    <div class="task-form">
      <input
        type="text"
        placeholder="Task title"
        [(ngModel)]="title"
      />

      <input
        type="text"
        placeholder="Description"
        [(ngModel)]="description"
      />

      <button (click)="createTask()">Create Task</button>
    </div>

    <div class="task-list">
      <div class="task-card" *ngFor="let task of tasks">
        <h3>{{ task.title }}</h3>
        <p>{{ task.description }}</p>
        <button (click)="deleteTask(task.id)">Delete</button>
      </div>
    </div>
  `,
})
export class TasksComponent implements OnInit {
  tasks: Task[] = [];
  title = '';
  description = '';

  private apiUrl = 'http://localhost:3333/tasks';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.http.get<Task[]>(this.apiUrl).subscribe((res) => {
      this.tasks = res;
    });
  }

  createTask() {
    if (!this.title.trim()) return;

    this.http
      .post<Task>(this.apiUrl, {
        title: this.title,
        description: this.description,
      })
      .subscribe(() => {
        this.title = '';
        this.description = '';
        this.loadTasks();
      });
  }

  deleteTask(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      this.loadTasks();
    });
  }
}
