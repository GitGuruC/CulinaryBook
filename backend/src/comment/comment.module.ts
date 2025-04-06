// src/comment/comment.module.ts
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Comment } from './comment.model';
import { CommentController } from './comment.controller';
import { CommentService } from './comment.service';

@Module({
  imports: [SequelizeModule.forFeature([Comment])],  // Здесь важно зарегистрировать модель Comment
  controllers: [CommentController],
  providers: [CommentService],
})
export class CommentModule {}

