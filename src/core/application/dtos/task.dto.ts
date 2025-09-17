import { TaskStatus } from '../../domain/entities/task.entity';

export class CreateTaskDto {
  title: string;
  description?: string;
}

export class UpdateTaskDto {
  title?: string;
  description?: string;
  status?: TaskStatus;
}

export class TaskResponseDto {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: Date;
  updatedAt: Date;
}

export class GetTasksQueryDto {
  status?: TaskStatus;
}
