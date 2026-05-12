import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { ApiKeyGuard } from '../auth/api-key.guard';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { CreatePostDto } from './dto/create-post.dto';

@Controller()
@UseGuards(ApiKeyGuard)
export class UsersController {
  constructor(private users: UsersService) {}

  @Post('users')
  createUser(@Body() dto: CreateUserDto) {
    return this.users.createUser(dto);
  }

  @Get('users')
  findUsers() {
    return this.users.findUsers();
  }

  @Post('users/:id/posts')
  createPost(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreatePostDto,
  ) {
    return this.users.createPost(id, dto);
  }

  @Get('users/:id/posts')
  findPosts(@Param('id', ParseIntPipe) id: number) {
    return this.users.findPosts(id);
  }
}
