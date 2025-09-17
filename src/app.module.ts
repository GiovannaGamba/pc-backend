import { Module } from '@nestjs/common';
import { TaskModule } from './infrastructure/http/task.module';

@Module({
  imports: [TaskModule],
})
export class AppModule {}
