import { Injectable } from '@nestjs/common';
import { TaskService } from '../../domain/services/task.service';
import { TaskResponseDto, GetTasksQueryDto } from '../dtos/task.dto';

@Injectable()
export class GetAllTasksUseCase {
  constructor(private readonly taskService: TaskService) {}

  async execute(query?: GetTasksQueryDto): Promise<TaskResponseDto[]> {
    let tasks;

    if (query?.status) {
      tasks = await this.taskService.getTasksByStatus(query.status);
    } else {
      tasks = await this.taskService.getAllTasks();
    }

    return tasks.map(task => ({
      id: task.id,
      title: task.title,
      description: task.description,
      status: task.status,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    }));
  }
}
