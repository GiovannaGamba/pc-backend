import { Injectable } from '@nestjs/common';
import { TaskService } from '../../domain/services/task.service';

@Injectable()
export class DeleteTaskUseCase {
  constructor(private readonly taskService: TaskService) {}

  async execute(id: string): Promise<void> {
    await this.taskService.deleteTask(id);
  }
}
