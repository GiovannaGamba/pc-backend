import { Injectable } from '@nestjs/common';
import { TaskService } from '../../domain/services/task.service';
import { CreateTaskDto, TaskResponseDto } from '../dtos/task.dto';

@Injectable()
export class CreateTaskUseCase {
  constructor(private readonly taskService: TaskService) {}

  async execute(createTaskDto: CreateTaskDto): Promise<TaskResponseDto> {
    const task = await this.taskService.createTask(
      createTaskDto.title,
      createTaskDto.description || '',
    );

    return {
      id: task.id,
      title: task.title,
      description: task.description,
      status: task.status,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    };
  }
}
