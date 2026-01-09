// // Import decorators used to handle HTTP requests (GET, POST, etc.)
// import {
//   Controller,
//   Get,
//   Post,
//   Put,
//   Delete,
//   Body,
//   Param,
// } from '@nestjs/common';

// // Import the service that contains business logic
// import { TodoService } from './todo.service';

// // This sets the base route for this controller
// // All routes will start with /todos
// @Controller('todos')
// export class TodoController {
//   // Inject TodoService so we can use its methods
//   constructor(private readonly todoService: TodoService) {}

//   // =========================
//   // GET /todos
//   // =========================
//   @Get()
//   getTodos() {
//     // Call the service to get all todos
//     // This returns data to the frontend
//     return this.todoService.findAll();
//   }

//   // =========================
//   // POST /todos
//   // =========================
//   @Post()
//   createTodo(
//     // @Body() gets JSON sent from frontend
//     // Example: { "todo": "Buy milk" }
//     @Body() body: { todo: string },
//   ) {
//     // Pass todo text to service to save in database
//     return this.todoService.create(body.todo);
//   }

//   // =========================
//   // PUT /todos/:id
//   // =========================
//   @Put(':id')
//   updateTodo(
//     // @Param('id') gets the id from the URL
//     // Example: /todos/3 → id = "3"
//     @Param('id') id: string,

//     // @Body() gets updated todo text from frontend
//     @Body() body: { todo: string },
//   ) {
//     // Convert id from string to number
//     // Then update the todo in the database
//     return this.todoService.update(Number(id), body.todo);
//   }

//   // =========================
//   // DELETE /todos/:id
//   // =========================
//   @Delete(':id')
//   deleteTodo(
//     // Get id from URL
//     @Param('id') id: string,
//   ) {
//     // Convert id to number and delete from database
//     return this.todoService.delete(Number(id));
//   }
// }
import { Controller,Get,Post,Body,Param, Put,Delete} from "@nestjs/common";
import { TodoService } from "./todo.service";
@Controller('todos')
export class TodoController {
  constructor(private readonly TodoService: TodoService) {}

  @Get()
  getTodos() {
    return this.TodoService.findAll()
  }
  @Post()
  createTodo(@Body()body:{todo:string},){
  return this.TodoService.create(body.todo)
 

  }
@Put(':id')
updateTodo(
@Param('id') id:string,

@Body() body:{todo:string},

){
  return this.TodoService.update(Number(id), body.todo);
}

@Delete(':id')
deleteTodo(@Param('id')id:string,
){
return this.TodoService.delete(Number(id))
}


}