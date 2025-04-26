import { Controller, Get, Post, Body, Patch, Param, Delete, Res, Put, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from './dto/user.dto';
import { Response } from 'express';
import { JwtAuthGuard } from 'src/auth/auth.guard';
import { Roles, RolesGuard } from 'src/auth/roles.guard';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @Roles('admin')
  async create(@Body() user: UserDto) {
    return await this.userService.create(user);
  }

  @Get()
  @Roles('admin')
  async findAll() {
    return await this.userService.findAll();
  }

  @Get(':id')
  @Roles('admin')
  async findOne(@Param('id') id: string, @Res() res: Response) {
    const user = await this.userService.findOne(id.toString());
        if (user == null) {
            res.status(404).send({ message: `User: ${id} does not exists` });
        }
        return res.status(200).send(user);
  }

  @Put(':id')
  @Roles('admin')
  async update(@Param('id') id: string, @Body() user: UserDto) {
    return await this.userService.update(id.toString(), user);
  }

  @Delete(':id')
  @Roles('admin')
  async remove(@Param('id') id: string) {
    return await this.userService.remove(id.toString());
  }
}
