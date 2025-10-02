import { Injectable } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TodosService {
  constructor(private prisma: PrismaService) {}
  async createTodo(userId: number, dto: CreateTodoDto) {
    return this.prisma.todo.create({
      data: {
        task: dto.task,
        description: dto.description,
        userId,
        categoryId: dto.categoryId,
      },
    });
  }

  async getTodos() {
    const todos = await this.prisma.todo.findMany({
      include: { category: true },
    });
    console.log(todos);
    return todos;
  }
}
