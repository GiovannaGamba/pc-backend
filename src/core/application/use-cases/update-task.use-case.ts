import { Injectable } from '@nestjs/common';
import { TaskService } from '../../domain/services/task.service';
import { UpdateTaskDto, TaskResponseDto } from '../dtos/task.dto';

@Injectable()
export class UpdateTaskUseCase {
  constructor(private readonly taskService: TaskService) {}

  async execute(id: string, updateTaskDto: UpdateTaskDto): Promise<TaskResponseDto> {
    const task = await this.taskService.updateTask(id, {
      title: updateTaskDto.title,
      description: updateTaskDto.description,
      status: updateTaskDto.status,
    });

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
