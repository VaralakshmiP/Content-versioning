import { Controller, Get, Post, Body, Patch, Param, Delete, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/auth.dto';
import { UserService } from 'src/user/user.service';
import { UserDto } from 'src/user/dto/user.dto';
import { Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly userService: UserService, private readonly authService: AuthService) {}

  @Post('/register')
  async register(@Body() user: UserDto) {
    console.log("user =====", user);
    return  await this.userService.create(user);
  }


  @Post('/login')
  async create(@Body() user: LoginDto, @Res() response: Response) {
    const res = await this.authService.login(user);
    if (res == null) {
      return response.status(401).send({ message: 'Invalid credentials' });
    }
    return response.status(200).send(res);
  }

}
