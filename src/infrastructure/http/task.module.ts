import { Module } from '@nestjs/common';
import { TaskController } from './controllers/task.controller';
import { TaskService } from '../../core/domain/services/task.service';
import { JsonTaskRepository } from '../database/repositories/json-task.repository';
import { CreateTaskUseCase } from '../../core/application/use-cases/create-task.use-case';
import { GetAllTasksUseCase } from '../../core/application/use-cases/get-all-tasks.use-case';
import { UpdateTaskUseCase } from '../../core/application/use-cases/update-task.use-case';
import { DeleteTaskUseCase } from '../../core/application/use-cases/delete-task.use-case';

@Module({
  controllers: [TaskController],
  providers: [
    TaskService,
    {
      provide: 'TaskRepository',
      useClass: JsonTaskRepository,
    },
    CreateTaskUseCase,
    GetAllTasksUseCase,
    UpdateTaskUseCase,
    DeleteTaskUseCase,
  ],
  exports: [TaskService],
})
export class TaskModule {}
