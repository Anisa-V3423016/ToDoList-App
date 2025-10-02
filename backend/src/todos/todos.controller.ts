import { Controller, Get, Post, Body, Req, UseGuards } from '@nestjs/common';
import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Req() req, @Body() dto: CreateTodoDto) {
    const userId = req.user.id; //diambil dari JWT
    return this.todosService.createTodo(userId, dto);
  }
  @Get()
  async findAll() {
    return this.todosService.getTodos();
  }
}
