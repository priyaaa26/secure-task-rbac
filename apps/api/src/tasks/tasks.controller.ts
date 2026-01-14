import { Request, Response } from 'express';
import { logAudit } from '../audit/audit.logger';

/**
 * In-memory task store
 */
interface Task {
  id: number;
  title: string;
  description: string;
  ownerId: number;
  orgId: number;
}

let tasks: Task[] = [];
let idCounter = 1;

/**
 * CREATE TASK
 * OWNER, ADMIN
 */
export const createTask = (req: Request, res: Response) => {
  const user = req.user;

  if (!user) {
    logAudit({
      userId: -1,
      role: 'UNKNOWN',
      action: 'CREATE_TASK',
      resource: 'task',
      timestamp: new Date().toISOString(),
      result: 'DENIED',
    });
    return res.status(401).json({ message: 'Unauthorized' });
  }

  if (user.role === 'VIEWER') {
    logAudit({
      userId: user.id,
      role: user.role,
      action: 'CREATE_TASK',
      resource: 'task',
      timestamp: new Date().toISOString(),
      result: 'DENIED',
    });
    return res.status(403).json({ message: 'Forbidden' });
  }

  const task: Task = {
    id: idCounter++,
    title: req.body.title,
    description: req.body.description,
    ownerId: user.id,
    orgId: user.orgId,
  };

  tasks.push(task);

  logAudit({
    userId: user.id,
    role: user.role,
    action: 'CREATE_TASK',
    resource: `task:${task.id}`,
    timestamp: new Date().toISOString(),
    result: 'SUCCESS',
  });

  res.status(201).json(task);
};

/**
 * GET TASKS (ORG SCOPED)
 */
export const getTasks = (req: Request, res: Response) => {
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const scopedTasks = tasks.filter(
    (task) => task.orgId === user.orgId
  );

  res.json(scopedTasks);
};

/**
 * UPDATE TASK
 * OWNER, ADMIN
 */
export const updateTask = (req: Request, res: Response) => {
  const user = req.user;
  const id = Number(req.params.id);

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  if (user.role === 'VIEWER') {
    logAudit({
      userId: user.id,
      role: user.role,
      action: 'UPDATE_TASK',
      resource: `task:${id}`,
      timestamp: new Date().toISOString(),
      result: 'DENIED',
    });
    return res.status(403).json({ message: 'Forbidden' });
  }

  const task = tasks.find((t) => t.id === id);
  if (!task || task.orgId !== user.orgId) {
    return res.status(404).json({ message: 'Task not found' });
  }

  task.title = req.body.title ?? task.title;
  task.description = req.body.description ?? task.description;

  logAudit({
    userId: user.id,
    role: user.role,
    action: 'UPDATE_TASK',
    resource: `task:${id}`,
    timestamp: new Date().toISOString(),
    result: 'SUCCESS',
  });

  res.json(task);
};

/**
 * DELETE TASK
 * OWNER only
 */
export const deleteTask = (req: Request, res: Response) => {
  const user = req.user;
  const id = Number(req.params.id);

  if (!user || user.role !== 'OWNER') {
    logAudit({
      userId: user?.id ?? -1,
      role: user?.role ?? 'UNKNOWN',
      action: 'DELETE_TASK',
      resource: `task:${id}`,
      timestamp: new Date().toISOString(),
      result: 'DENIED',
    });
    return res.status(403).json({ message: 'Forbidden' });
  }

  const index = tasks.findIndex(
    (t) => t.id === id && t.orgId === user.orgId
  );

  if (index === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }

  tasks.splice(index, 1);

  logAudit({
    userId: user.id,
    role: user.role,
    action: 'DELETE_TASK',
    resource: `task:${id}`,
    timestamp: new Date().toISOString(),
    result: 'SUCCESS',
  });

  res.json({ message: 'Task deleted successfully' });
};
