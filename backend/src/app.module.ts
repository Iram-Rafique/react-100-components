import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodoModule } from './todo/todo.module';



@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres', // your DB username
      password: 'Rafique1', // your DB password
      database: 'testdb', // DB you just created
      autoLoadEntities: true,
      synchronize: true, // auto create tables during dev
    }),
    TodoModule,
  
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
