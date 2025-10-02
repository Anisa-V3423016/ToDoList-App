import { IsString, IsInt, IsOptional } from 'class-validator';

export class CreateTodoDto {
  @IsString() task: string;
  @IsString() @IsOptional() description?: string;
  @IsInt() categoryId: number;
}