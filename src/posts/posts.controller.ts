import {
  Controller,
  Post,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { ApiKeyGuard } from '../auth/api-key.guard';
import { PostsService } from './posts.service';
import { CreateCommentDto } from './dto/create-comment.dto';

@Controller('posts')
@UseGuards(ApiKeyGuard)
export class PostsController {
  constructor(private posts: PostsService) {}

  @Post(':id/comments')
  createComment(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateCommentDto,
  ) {
    return this.posts.createComment(id, dto);
  }
}
