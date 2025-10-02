import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from '../todos/dto/register.dto';
import { LoginDto } from '../todos/dto/login.dto';

@Controller('auth') // base route
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login') // <- endpoint login
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}
