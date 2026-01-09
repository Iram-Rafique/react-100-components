import { Module } from '@nestjs/common';
import { TodoService } from './todo.service';
import { TodoController } from './todo.controller';//ADD
import { TypeOrmModule } from '@nestjs/typeorm';//ADD
import { Todo } from './todo.entity';
@Module({
  imports: [TypeOrmModule.forFeature([Todo])],//ADD
  providers: [TodoService],
  controllers: [TodoController],
})
export class TodoModule {}
