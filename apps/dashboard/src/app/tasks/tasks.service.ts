// apps/api/src/tasks/tasks.service.ts

export interface Task {
  id: number;
  title: string;
  description: string;
  ownerId: number;
  orgId: number;
}

let tasks: Task[] = [];
let idCounter = 1;

export const TasksService = {
  create(task: Omit<Task, 'id'>): Task {
    const newTask: Task = {
      id: idCounter++,
      ...task,
    };
    tasks.push(newTask);
    return newTask;
  },

  findByOrg(orgId: number): Task[] {
    return tasks.filter((task) => task.orgId === orgId);
  },

  findById(id: number): Task | undefined {
    return tasks.find((task) => task.id === id);
  },

  update(id: number, updates: Partial<Task>): Task | null {
    const task = tasks.find((t) => t.id === id);
    if (!task) return null;

    Object.assign(task, updates);
    return task;
  },

  delete(id: number): boolean {
    const before = tasks.length;
    tasks = tasks.filter((t) => t.id !== id);
    return tasks.length < before;
  },
};
