import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from '../todos/dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from '../todos/dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

 async register(dto: RegisterDto) {
    const { name, email, password } = dto;

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // simpan user ke database, tapi pilih field yang dikembalikan
    const user = await this.prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        // password tidak dipilih, jadi tidak muncul di response
      },
    });
    return user;
  }

  async login(dto: LoginDto) {
    // Cari user berdasarkan email
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user) throw new UnauthorizedException('Invalid credentials');

    // Compare password
    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid)
      throw new UnauthorizedException('Invalid credentials');

    // Generate JWT token
    const token = this.jwtService.sign({ userId: user.id, email: user.email });

    return { access_token: token };
  }
}
