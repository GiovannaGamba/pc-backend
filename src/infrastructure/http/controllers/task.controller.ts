import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { CreateTaskUseCase } from '../../../core/application/use-cases/create-task.use-case';
import { GetAllTasksUseCase } from '../../../core/application/use-cases/get-all-tasks.use-case';
import { UpdateTaskUseCase } from '../../../core/application/use-cases/update-task.use-case';
import { DeleteTaskUseCase } from '../../../core/application/use-cases/delete-task.use-case';
import { CreateTaskDto, UpdateTaskDto, GetTasksQueryDto } from '../../../core/application/dtos/task.dto';
import { TaskNotFoundError, InvalidTaskDataError } from '../../../core/domain/errors/domain.errors';

@Controller('tasks')
export class TaskController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly getAllTasksUseCase: GetAllTasksUseCase,
    private readonly updateTaskUseCase: UpdateTaskUseCase,
    private readonly deleteTaskUseCase: DeleteTaskUseCase,
  ) {}

  @Post()
  async createTask(@Body() createTaskDto: CreateTaskDto) {
    try {
      return await this.createTaskUseCase.execute(createTaskDto);
    } catch (error) {
      if (error instanceof InvalidTaskDataError) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }
      throw new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get()
  async getAllTasks(@Query() query: GetTasksQueryDto) {
    try {
      return await this.getAllTasksUseCase.execute(query);
    } catch (error) {
      throw new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Put(':id')
  async updateTask(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    try {
      return await this.updateTaskUseCase.execute(id, updateTaskDto);
    } catch (error) {
      if (error instanceof TaskNotFoundError) {
        throw new HttpException(error.message, HttpStatus.NOT_FOUND);
      }
      if (error instanceof InvalidTaskDataError) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }
      throw new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Delete(':id')
  async deleteTask(@Param('id') id: string) {
    try {
      await this.deleteTaskUseCase.execute(id);
      return { message: 'Task deleted successfully' };
    } catch (error) {
      if (error instanceof TaskNotFoundError) {
        throw new HttpException(error.message, HttpStatus.NOT_FOUND);
      }
      throw new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
