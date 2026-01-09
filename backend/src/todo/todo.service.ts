
// // Marks this class as a NestJS service so it can be injected into controllers
// import { Injectable } from '@nestjs/common';

// // Allows us to inject a database repository (TypeORM + NestJS bridge)
// import { InjectRepository } from '@nestjs/typeorm';

// // Repository is a TypeORM class that gives us DB methods (find, save, update, delete)
// import { Repository } from 'typeorm';

// // Import the Todo entity (this represents the "todo" table in PostgreSQL)
// import { Todo } from './todo.entity';

// // Tells NestJS this class contains business logic
// @Injectable()
// export class TodoService {
//   // Constructor runs automatically when NestJS creates this service
//   constructor(
//     // Inject the repository connected to the Todo table
//     // This gives us access to the database
//     @InjectRepository(Todo)

//     // todoRepo is our database tool for the Todo table
//     // Repository<Todo> means this repo works with Todo rows
//     private todoRepo: Repository<Todo>,
//   ) {}

//   // =========================
//   // GET all todos
//   // =========================
//   findAll() {
//     // Fetch all rows from the todo table
//     // SQL equivalent: SELECT * FROM todo;
//     return this.todoRepo.find();
//   }

//   // =========================
//   // CREATE a new todo
//   // =========================
//   create(todo: string) {
//     // Create a new Todo object in memory (NOT saved yet)
//     const newTodo = this.todoRepo.create({ todo });

//     // Save the new todo to the database
//     // SQL equivalent: INSERT INTO todo (todo) VALUES ('text');
//     // Returns the saved todo (with id)
//     return this.todoRepo.save(newTodo);
//   }


//   // =========================
//   // UPDATE an existing todo
//   // =========================
//   update(id: number, todo: string) {
//     // Update the todo text where the id matches
//     // SQL equivalent:
//     // UPDATE todo SET todo = 'new text' WHERE id = X;
//     return this.todoRepo.update(id, { todo });
//   }


//   // =========================
//   // DELETE a todo
//   // =========================
//   delete(id: number) {
//     // Delete the todo with this id
//     // SQL equivalent:
//     // DELETE FROM todo WHERE id = X;
//     return this.todoRepo.delete(id);
//   }
// }
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Todo } from "./todo.entity";
@Injectable()
export class TodoService{
  constructor(
    @InjectRepository(Todo)
    private todoRepo:Repository<Todo>,
  )
{}

findAll(){
 return this.todoRepo.find();
}

create(todo:string){
  const newTodo = this.todoRepo.create({todo})
  return this.todoRepo.save(newTodo)

}

update(id:number,todo:string){
  return this.todoRepo.update(id,{todo})

}

delete(id:number){
  return this.todoRepo.delete(id)
}


}