import { Injectable, Inject } from '@nestjs/common';
import { Task, TaskStatus } from '../entities/task.entity';
import type { TaskRepository } from '../repositories/task.repository';
import { TaskNotFoundError, InvalidTaskDataError } from '../errors/domain.errors';

@Injectable()
export class TaskService {
  constructor(@Inject('TaskRepository') private readonly taskRepository: TaskRepository) {}

  async createTask(title: string, description: string): Promise<Task> {
    if (!title || title.trim().length === 0) {
      throw new InvalidTaskDataError('Title is required');
    }

    const task = Task.create({
      title: title.trim(),
      description: description || '',
      status: TaskStatus.PENDING,
    });

    return await this.taskRepository.create(task);
  }

  async getTaskById(id: string): Promise<Task> {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new TaskNotFoundError(id);
    }
    return task;
  }

  async getAllTasks(): Promise<Task[]> {
    return await this.taskRepository.findAll();
  }

  async getTasksByStatus(status: TaskStatus): Promise<Task[]> {
    return await this.taskRepository.findByStatus(status);
  }

  async updateTask(
    id: string,
    updates: {
      title?: string;
      description?: string;
      status?: TaskStatus;
    },
  ): Promise<Task> {
    const task = await this.getTaskById(id);

    if (updates.title !== undefined) {
      task.updateTitle(updates.title);
    }

    if (updates.description !== undefined) {
      task.updateDescription(updates.description);
    }

    if (updates.status !== undefined) {
      task.updateStatus(updates.status);
    }

    return await this.taskRepository.update(task);
  }

  async deleteTask(id: string): Promise<void> {
    await this.getTaskById(id); 
    await this.taskRepository.delete(id);
  }
}
