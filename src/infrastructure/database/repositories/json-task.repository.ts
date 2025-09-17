import { Injectable } from '@nestjs/common';
import { Task, TaskStatus } from '../../../core/domain/entities/task.entity';
import { TaskRepository } from '../../../core/domain/repositories/task.repository';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class JsonTaskRepository implements TaskRepository {
  private readonly dataFilePath = path.join(process.cwd(), 'data', 'tasks.json');

  constructor() {
    this.ensureDataDirectory();
  }

  private ensureDataDirectory(): void {
    const dataDir = path.dirname(this.dataFilePath);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(this.dataFilePath)) {
      fs.writeFileSync(this.dataFilePath, JSON.stringify([]));
    }
  }

  private readTasks(): Task[] {
    try {
      const data = fs.readFileSync(this.dataFilePath, 'utf8');
      const tasksData = JSON.parse(data);
      return tasksData.map((taskData: any) => Task.fromPersistence({
        ...taskData,
        createdAt: new Date(taskData.createdAt),
        updatedAt: new Date(taskData.updatedAt),
      }));
    } catch (error) {
      return [];
    }
  }

  private writeTasks(tasks: Task[]): void {
    const tasksData = tasks.map(task => task.toJSON());
    fs.writeFileSync(this.dataFilePath, JSON.stringify(tasksData, null, 2));
  }

  async create(task: Task): Promise<Task> {
    const tasks = this.readTasks();
    tasks.push(task);
    this.writeTasks(tasks);
    return task;
  }

  async findById(id: string): Promise<Task | null> {
    const tasks = this.readTasks();
    const task = tasks.find(t => t.id === id);
    return task || null;
  }

  async findAll(): Promise<Task[]> {
    return this.readTasks();
  }

  async findByStatus(status: TaskStatus): Promise<Task[]> {
    const tasks = this.readTasks();
    return tasks.filter(task => task.status === status);
  }

  async update(task: Task): Promise<Task> {
    const tasks = this.readTasks();
    const index = tasks.findIndex(t => t.id === task.id);
    if (index === -1) {
      throw new Error('Task not found');
    }
    tasks[index] = task;
    this.writeTasks(tasks);
    return task;
  }

  async delete(id: string): Promise<void> {
    const tasks = this.readTasks();
    const filteredTasks = tasks.filter(t => t.id !== id);
    this.writeTasks(filteredTasks);
  }
}
